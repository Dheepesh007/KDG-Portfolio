import { Component, HostListener, output, signal } from '@angular/core';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-navbar',
  imports: [Icon],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {
  enquire = output<void>();
  menuOpen = signal(false);
  active = signal('home');
  links = [
    { id: 'home', name: 'Home' },
    { id: 'projects', name: 'Projects' },
    { id: 'skills', name: 'Skills' },
    { id: 'about', name: 'About' },
    { id: 'activities', name: 'Extra Activities' },
    { id: 'contact', name: 'Contact' }
  ];

  @HostListener('window:hashchange')
  @HostListener('window:scroll')
  @HostListener('window:resize')
  highlightSection() {
    let current = 'home';
    for (const link of this.links) {
      const section = document.getElementById(link.id);
      if (section && section.getBoundingClientRect().top <= 116) current = link.id;
    }
    // On tall screens the last two anchors can land at the same scroll position.
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
      const activities = document.getElementById('activities');
      const isVisible = activities && activities.getBoundingClientRect().top >= -1;
      current = location.hash === '#activities' && isVisible ? 'activities' : 'contact';
    }
    this.active.set(current);
  }

  @HostListener('document:keydown.escape')
  closeMenu() { this.menuOpen.set(false); }
}
