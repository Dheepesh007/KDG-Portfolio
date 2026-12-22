import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-icon',
  templateUrl: './icon.html',
  styles: [':host { display: inline-flex; flex-shrink: 0; align-items: center; justify-content: center; }']
})
export class Icon {
  @Input({ required: true }) name = '';
  @Input() size = 20;
}
