import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-all-gallary',
  imports: [],
  templateUrl: './all-gallary.html',
  styleUrl: './all-gallary.css',
})
export class AllGallary {
     @Input() images: string[] = [];



}
