import { Component, OnInit } from '@angular/core';
import {
  faDocker,
  faJs,
  faAngular,
  faNode,
  faJava
} from '@fortawesome/free-brands-svg-icons';
import {
  faHtml5,
  faCss3Alt
} from '@fortawesome/free-brands-svg-icons';
import { faLeaf } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-skill-bubble-grid',
  templateUrl: './skill-bubble-grid.component.html',
  styleUrls: ['./skill-bubble-grid.component.scss']
})
export class SkillBubbleGridComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }
  
  skills = [
    { title: 'JavaScript', icon: faJs },
    { title: 'CSS', icon: faCss3Alt },
    { title: 'HTML', icon: faHtml5 },
    { title: 'Node.js', icon: faNode },
    { title: 'Angular', icon: faAngular },
    { title: 'Java', icon: faJava },
    { title: 'Spring Boot', icon: faLeaf }, // fallback (temporary)
    { title: 'Docker', icon: faDocker }
  ];
}
