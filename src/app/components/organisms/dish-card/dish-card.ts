import { Component, inject, input, output } from '@angular/core';
import { MenuService } from '../../../services/menu.service';
import { Dish } from '../../../models/dish.model';
import { PriceTagComponent } from '../../atoms/price-tag/price-tag.component';
import { QuantityStepperComponent } from '../../molecules/quantity-stepper/quantity-stepper.component';
import { IonNote, IonBadge } from '@ionic/angular';

@Component({
  imports: [PriceTagComponent, QuantityStepperComponent, IonNote, IonBadge],
  selector: 'fn-dish-card',
  styleUrl: './dish-card.scss',
  templateUrl: './dish-card.html',
})
export class DishCard {

  dish = input.required<Dish>();
  quantity=input(0)

  maxQuantity=input(10);

  quantityChange = output<number>();

  



}
