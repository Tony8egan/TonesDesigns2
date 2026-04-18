import { Component } from '@angular/core';

@Component({
  selector: 'app-tile-grid',
  templateUrl: './tile-grid.component.html',
  styleUrls: ['./tile-grid.component.scss']
})
export class TileGridComponent {
  tiles = [
  {
    title: 'Software Engineer',
    content: 'Ive worked at Ericsson as a software Engineer for over 4 years.',
    image:'../../../assets/ericssonLogo.png'
  },
  {
    title: 'Postgrad',
    content: 'I studied interaction and Experience design and the University of Limerick.',
    image:'../../../assets/ULLogo.png'
  },
  {
    title: 'Customer Success',
    content: 'I worked as Tech Support Engineer and Implementation manager at Altify.',
    image:'../../../assets/altify_logo.jpeg'
  },
  {
    title: 'Undergrad',
    content: 'I studied multimedia and computer games design and the University of Limerick.',
    image:'../../../assets/ULLogo.png'
  }
];
}