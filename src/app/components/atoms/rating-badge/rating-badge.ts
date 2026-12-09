import { DecimalPipe } from '@angular/common';
import { Component,input } from '@angular/core';
import { IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { starOutline } from 'ionicons/icons';
export type RatingTagSize = 'sm' | 'md' | 'lg';

@Component({
  selector: 'fn-rating-tag',
  imports: [IonIcon,DecimalPipe],
  template: `<span class="rating" [class]="size()"><ion-icon name="star-outline" aria-hidden="true" /> {{ rating() | number: '1.1-1'}}</span>`,
  styles: `
    .rating {
      white-space: nowrap;
    }
    .sm { font-size: var(--fn-text-sm); }
    .md { font-size: var(--fn-text-base); }
    .lg { font-size: var(--fn-text-xl); }
  `,
})
export class RatingBadge {
   constructor() {
      addIcons({starOutline});
    }
  rating = input.required<number>();
  size = input<RatingTagSize>('md');
}
