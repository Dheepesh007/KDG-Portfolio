import { Component } from '@angular/core';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-skills',
  imports: [Icon],
  templateUrl: './skills.html',
  styleUrl: './skills.css'
})
export class Skills {
  groups = [
    { title: 'Web development', icon: 'code', skills: [
      'Angular', 'React', 'JavaScript', 'HTML', 'CSS', 'Node.js', 'Express', 'MongoDB', 'REST APIs', 'Git'
    ] },
    { title: 'Data analytics', icon: 'chart', skills: [
      'Power BI', 'SQL', 'Python', 'Pandas', 'Excel', 'MySQL', 'Matplotlib', 'Data cleaning', 'Exploratory analysis'
    ] }
  ];
}
