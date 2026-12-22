import { Component } from '@angular/core';
import { Icon } from '../icon/icon';
import { profile } from '../profile';

@Component({
  selector: 'app-about',
  imports: [Icon],
  templateUrl: './about.html',
  styleUrl: './about.css'
})
export class About {
  profile = profile;
}
