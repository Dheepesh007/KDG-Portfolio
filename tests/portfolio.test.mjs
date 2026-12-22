import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { JSDOM, VirtualConsole } from 'jsdom';

const tick = () => new Promise(resolve => setTimeout(resolve, 45));

async function portfolio(t, netlify = false) {
  const errors = [];
  const logs = new VirtualConsole();
  logs.on('jsdomError', error => {
    // jsdom has no email client.
    if (!error.message.includes('navigation')) errors.push(error);
  });
  logs.on('error', error => errors.push(error));

  const dom = new JSDOM(readFileSync('dist/index.html', 'utf8'), {
    url: 'https://portfolio.example/', pretendToBeVisual: true, runScripts: 'outside-only', virtualConsole: logs
  });
  const w = dom.window;
  w.scrollTo = () => {};
  w.HTMLDialogElement.prototype.showModal = function () { this.setAttribute('open', ''); };
  w.HTMLDialogElement.prototype.close = function () { this.removeAttribute('open'); };
  const doc = w.document;
  if (netlify) {
    doc.querySelector('#netlify-registration').innerHTML += '<input type="hidden" name="form-name" value="portfolio-enquiry">';
  }
  const script = doc.querySelector('script[type="module"]').getAttribute('src');
  w.eval(readFileSync('dist/' + script, 'utf8'));
  t.after(() => {
    w.close();
    assert.deepEqual(errors.map(e => e.message || e), []);
  });
  await tick();
  for (let i = 0; i < 20 && !doc.querySelector(".filters button"); i++) await tick();
  return { w, doc };
}

test('page, assets, contact details and anchor links', async t => {
  const { doc } = await portfolio(t);
  assert.match(doc.querySelector('h1').textContent, /Kuppam Dheepesh Gupta/);
  assert.match(doc.querySelector('#activities').textContent, /Kairo Studio/);
  assert.doesNotMatch(doc.querySelector('#experience').textContent, /Kairo/);
  assert.doesNotMatch(doc.body.textContent, /cgpa|grades|%|results/i);
  for (const node of doc.querySelectorAll('a[href^="#"]')) {
    assert.ok(doc.querySelector(node.hash), node.href);
  }
  for (const node of doc.querySelectorAll('img, a[download], link[rel="stylesheet"], link[rel="icon"]')) {
    const path = new URL(node.src || node.href).pathname;
    assert.ok(existsSync('dist' + path), path);
  }
  const profileLinks = [...doc.querySelectorAll('a[href^="https://"]')].map(a => a.href);
  for (const part of ['Ekalavyauniversity','Foodie-delivery-app','AI-Food-Waste-Pattern-Analyzer','kairo.swaplyone.in','ekalavyauniversity.netlify.app', 'linkedin.com/in/kuppam-dheepesh-gupta']) {
    assert.ok(profileLinks.some(href => href.includes(part)), part);
  }
  assert.ok(doc.querySelector('a[href="mailto:dheepeshkuppam@gmail.com"]'));
  assert.ok(doc.querySelector('a[href="tel:+918885145893"]'));
});

test('project filters and project dialogs', async t => {
  const { doc } = await portfolio(t);
  const buttons = doc.querySelectorAll('.filters button');
  for (const index of [2, 1, 0]) {
    buttons[index].click();
    await tick();
    const cards = doc.querySelectorAll('#projects article');
    assert.equal(cards.length, index === 0 ? 4 : 2);
    for (const card of cards) {
      if (index) assert.equal(card.querySelector('.category').textContent, buttons[index].getAttribute('aria-label'));
      card.querySelector('button').click();
      await tick();
      assert.equal(doc.querySelector('dialog[open] h2').textContent, card.querySelector('h3').textContent);
      doc.querySelector('dialog[open] .close').click();
      assert.equal(doc.querySelector('dialog[open]'), null);
    }
  }
});

test('menu closes on Escape and both enquiry buttons work', async t => {
  const { w, doc } = await portfolio(t);
  const toggle = doc.querySelector('.toggle');
  toggle.click();
  await tick();
  assert.equal(toggle.getAttribute('aria-expanded'), 'true');
  doc.dispatchEvent(new w.KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
  await tick();
  assert.equal(toggle.getAttribute('aria-expanded'), 'false');
  for (const button of doc.querySelectorAll('header .btn, footer .btn')) {
    button.click();
    await tick();
    assert.ok(doc.querySelector('app-enquiry dialog[open]'));
    doc.querySelector('app-enquiry button.close').click();
  }
});

function fill(w, doc) {
  const form = doc.querySelector('app-enquiry form');
  const set = (key, value) => {
    const input = form.elements.namedItem(key);
    input.value = value;
    input.dispatchEvent(new w.Event('input', { bubbles: true }));
  };
  assert.equal(form.checkValidity(), false);
  set('name', 'Recruiter');
  set('email', 'someone@example');
  set('topic', 'Data analytics');
  set('message', 'Data & research');
  assert.equal(form.checkValidity(), false);
  set('email', 'someone@example.com');
  set('message', '   ');
  assert.equal(form.checkValidity(), false);
  set('message', 'Data & research');
  assert.ok(form.checkValidity());
  return form;
}

test('email fallback validates input, prepares a draft and never reports delivery', async t => {
  const { w, doc } = await portfolio(t);
  doc.querySelector('header .btn').click();
  const form = fill(w, doc);
  form.requestSubmit();
  await tick();
  assert.match(doc.querySelector('textarea[readonly]').value, /Data & research\n\nRecruiter\nsomeone@example.com/);
  assert.doesNotMatch(doc.body.textContent, /has been submitted/);
});

for (const ok of [true, false]) {
  test('mock Netlify ' + (ok ? 'success' : 'failure keeps the message'), async t => {
    const { w, doc } = await portfolio(t, true);
    doc.querySelector('header .btn').click();
    const form = fill(w, doc);
    let request;
    w.fetch = async (_, opts) => { request = opts; return { ok }; };
    form.requestSubmit();
    await tick();
    assert.equal(request.method, 'POST');
    assert.equal(request.body.get('form-name'), 'portfolio-enquiry');
    assert.equal(request.body.get('message'), 'Data & research');
    if (ok) assert.match(doc.body.textContent, /has been submitted/);
    else {
      assert.equal(form.elements.namedItem('message').value, 'Data & research');
      assert.match(form.textContent, /Open email draft/);
    }
  });
}

test('student introduction, startup, and scroll cue are clear', async t => {
  const { doc } = await portfolio(t);
  const hero = doc.querySelector('#home');
  assert.match(hero.textContent, /Welcome to my portfolio/);
  assert.match(hero.textContent, /AI\/ML Engineering Student/);
  assert.match(hero.textContent, /Seeking Web Developer and Data Analyst roles/);
  const cue = hero.querySelector('.explore');
  assert.equal(cue.textContent.trim(), 'Scroll to explore');
  assert.equal(cue.hash, '#projects');
  assert.match(doc.querySelector('#activities').textContent, /Kairo Studio is a web design startup/);
  assert.doesNotMatch(doc.querySelector('#about').textContent, /Kairo/);
});

test('uses port 4200 and respects motion preferences without blur filters', () => {
  const config = JSON.parse(readFileSync('angular.json', 'utf8'));
  assert.equal(config.projects.portfolio.architect.serve.options.port, 4200);
  const css = readFileSync('src/styles.css', 'utf8');
  assert.match(css, /prefers-reduced-motion: reduce/);
  assert.match(css, /animation: none !important/);
  for (const path of ['src/styles.css','src/app/navbar/navbar.css','src/app/home/home.css']) {
    assert.doesNotMatch(readFileSync(path, 'utf8'), /blur\s*\(/i);
  }
});
