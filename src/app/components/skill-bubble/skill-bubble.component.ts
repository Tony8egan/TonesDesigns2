import { Component, OnInit,Input } from '@angular/core';
import { faDocker } from '@fortawesome/free-brands-svg-icons';
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';

@Component({
  selector: 'app-skill-bubble',
  templateUrl: './skill-bubble.component.html',
  styleUrls: ['./skill-bubble.component.scss']
})
export class SkillBubbleComponent implements OnInit {
  @Input() title!: string;
  @Input() icon!: IconDefinition;
  faDocker = faDocker;

  constructor() { }

  ngOnInit(): void {
  }

}
