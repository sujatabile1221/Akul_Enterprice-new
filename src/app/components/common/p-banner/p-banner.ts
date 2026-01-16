import { CommonModule } from '@angular/common';
import { Component ,Input } from '@angular/core';

@Component({
  selector: 'app-p-banner',
  imports: [CommonModule],
  templateUrl: './p-banner.html',
  styleUrl: './p-banner.css',
})
export class PBanner {
@Input() bgImage: string = '';
  @Input() title: string = '';
  @Input() subtitle: string = '';

}
