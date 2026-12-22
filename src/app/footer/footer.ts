import { Component, output } from '@angular/core';
import { Icon } from '../icon/icon';
import { profile } from '../profile';

@Component({
  selector: 'app-footer',
  imports: [Icon],
  templateUrl: './footer.html',
  styleUrl: './footer.css'
})
export class Footer {
  profile = profile;
  enquire = output<void>();
}
