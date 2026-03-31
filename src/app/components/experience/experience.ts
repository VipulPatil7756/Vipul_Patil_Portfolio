import { Component } from '@angular/core';
import { ScrollAnimationDirective } from '../../directives/scroll-animation.directive';

interface Experience {
  id: number;
  company: string;
  role: string;
  startDate: string;
  endDate: string;
  isCurrent: boolean;
  description: string[];
  technologies: string[];
  location: string;
  type: string;
}

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [ScrollAnimationDirective],
  templateUrl: './experience.html',
  styleUrl: './experience.css',
})
export class ExperienceComponent {
  experiences: Experience[] = [
    {
      id: 1,
      company: 'Infosys Ltd.',
      role: 'Technology Analyst',
      startDate: 'June 2025',
      endDate: 'Present',
      isCurrent: true,
      description: [
        'Enhanced Ocean Desktop Application using Angular 18 with reusable components, routing, and form validations.',
        'Integrated REST APIs and implemented state management.',
        'Built responsive UI with Angular Material and optimized performance using lazy loading.',
        'Wrote unit tests (Jasmine/ Karma) and ensured 90%+ code coverage.',
        'Led complete UI development using Angular following component-based design approach.',
        'Developed responsive web interfaces using HTML5, CSS3, JavaScript, Bootstrap, and Angular 2+.',
        'Consumed RESTful Web APIs (JSON) for dynamic chatbot question modules.',
        'Improved frontend performance by optimizing DOM rendering and reducing page load time by 30%.',
      ],
      technologies: ['Angular', 'Javascript', 'TypeScript', 'HTML&CSS', 'RxJS', 'NgRx', 'Angular Material', 'Unit Testing', 'REST APIs'],
      location: 'Pune',
      type: 'Full-time',
    },
    {
      id: 2,
      company: 'Capgemini India Pvt Ltd, Pune',
      role: 'Senior Software Engineer',
      startDate: 'August 2021',
      endDate: 'June 2025',
      isCurrent: false,
      description: [
        'Involved in the design and development of applications as per requirements across all modules.',
        'Responsible for developing UI pages using Angular, HTML5, CSS3, JavaScript, PrimeNG, and Bootstrap.',
        'Worked with Angular versions 12, 13, 15, and 17 to develop dynamic Single Page Applications (SPAs).',
        'To learn and adopt best practices like writing clean and reusable code to deliver high-quality software and value to end customers ASAP',
        'To act as mentor for less experienced peers through both technical and leadership skills to collaborate with team members',
        'Work closely with the development team, UI/UX team, QA analysts and other stakeholders to ensure an efficient product development process',
        'Participate in team\'s scrum meetings and provide inputs or any enhancements needed for the sprint goals to be achieved.',
        'Utilized tools and technologies such as Angular 12+, Javascript, Typescript, HTML5, CSS3, Bootstrap 5, Angular Material, JSON, Git, Jira, Bitbucket, Agile Methodology and VS Code for development and version control.',
      ],
      technologies: ['Angular', 'JavaScript','Typescript', 'HTML5', 'CSS3', 'Bootstrap', 'RxJS', 'NgRx', 'Angular Material' ],
      location: 'Pune',
      type: 'Full-time',
    }
  ];

  education = [
    {
      degree: 'BTech in Electrical Engineering',
      institution: 'R.C.Patel Institute of Technology, Shirpur',
      year: '2017 - 2021',
      grade: '8.89 CGPA',
    },
  ];
}
