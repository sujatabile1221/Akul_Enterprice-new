import { Component,Input } from '@angular/core';

@Component({
  selector: 'app-info-section',
  imports: [],
  templateUrl: './info-section.html',
  styleUrl: './info-section.css',
})
export class InfoSection {
  @Input() heading!: string;
  @Input() description1!: string;
  @Input() description2!: string;
  @Input() quote!: string;
  @Input() image!: string;
}
