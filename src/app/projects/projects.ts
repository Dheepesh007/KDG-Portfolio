import { Component, signal } from '@angular/core';
import { Icon } from '../icon/icon';
import { profile } from '../profile';

export interface Project {
  title: string;
  category: string;
  image: string;
  summary: string;
  tools: string;
  details: string[];
  github?: string;
  live?: string;
}

@Component({
  selector: 'app-projects',
  imports: [Icon],
  templateUrl: './projects.html',
  styleUrl: './projects.css'
})
export class Projects {
  filters = ['All', 'Web development', 'Data analytics'];
  filter = signal('All');
  selected = signal<Project | null>(null);

  projects: Project[] = [
    {
      title: 'Ekalavya University',
      category: 'Web development',
      image: 'campus.webp',
      summary: 'A responsive university website with programme pages, contact forms and student account screens.',
      tools: 'React, Material UI, React Router',
      details: [
        'Split 13 pages into shared navigation, reusable components and page sections.',
        'Added input validation to the enquiry and account forms. The account screens are frontend demos.'
      ],
      github: profile.github + '/Ekalavyauniversity',
      live: 'https://ekalavyauniversity.netlify.app/'
    },
    {
      title: 'Online Retail Sales Analysis',
      category: 'Data analytics',
      image: 'retail.svg',
      summary: 'A Power BI report exploring sales patterns across 51,290 online retail records.',
      tools: 'Power BI, Data visualisation',
      details: [
        'Explored 51,290 transaction records to spot recurring sales patterns.',
        'Used Power BI charts to show how retail sales changed over time.'
      ]
    },
    {
      title: 'Foodie Delivery Platform',
      category: 'Web development',
      image: 'meals.webp',
      summary: 'A full-stack ordering app with restaurant browsing, a shopping cart and Stripe checkout.',
      tools: 'React, Redux Toolkit, Express, Node.js, MongoDB',
      details: [
        'Managed the shopping cart in Redux Toolkit and connected the React interface to an Express API.',
        'Used JWT for sign-in and built an admin dashboard to manage orders.'
      ],
      github: profile.github + '/Foodie-delivery-app'
    },
    {
      title: 'Food Waste Pattern Analyzer',
      category: 'Data analytics',
      image: 'waste.svg',
      summary: 'An analysis of hostel meal records to identify recurring food waste and guide meal planning.',
      tools: 'Python, Pandas, Pattern analysis',
      details: [
        'Organised food waste records to compare consumption across meals.',
        'Used recurring waste patterns to suggest adjustments to the amount of food prepared.'
      ],
      github: profile.github + '/AI-Food-Waste-Pattern-Analyzer'
    }
  ];

  get visibleProjects() {
    return this.projects.filter(project => this.filter() === 'All' || project.category === this.filter());
  }
}
