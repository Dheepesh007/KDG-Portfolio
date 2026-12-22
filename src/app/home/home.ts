import { afterNextRender, Component } from '@angular/core';
import { Icon } from '../icon/icon';
import { Projects } from '../projects/projects';
import { Skills } from '../skills/skills';
import { About } from '../about/about';
import { Activities } from '../activities/activities';
import { profile } from '../profile';

@Component({
  selector: 'app-home',
  imports: [Icon, Projects, Skills, About, Activities],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  profile = profile;

  constructor() {
    // Jump to a shared section link once Angular has rendered the page.
    afterNextRender(() => {
      const hash = location.hash;
      const section = document.getElementById(hash.slice(1));
      if (!section) return;
      // Wait for the local font so wrapping doesn't shift the target.
      document.fonts.ready.then(() => {
        if (location.hash === hash) section.scrollIntoView({ behavior: 'instant' });
      });
    });
  }
}
