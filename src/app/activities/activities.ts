import { Component } from '@angular/core';
import { Icon } from '../icon/icon';
import { profile } from '../profile';

@Component({
  selector: 'app-activities',
  imports: [Icon],
  templateUrl: './activities.html',
  styleUrl: './activities.css'
})
export class Activities {
  profile = profile;
}
