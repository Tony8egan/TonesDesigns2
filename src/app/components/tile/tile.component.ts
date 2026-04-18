import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-tile',
  templateUrl: './tile.component.html',
  styleUrls: ['./tile.component.scss']
})
export class TileComponent {
  @Input() title!: string;
  @Input() content!: string;
  @Input() image!: string;

isExpanded = false;

expand() {
  this.isExpanded = !this.isExpanded;
}

close() {
  this.isExpanded = false;
}
}