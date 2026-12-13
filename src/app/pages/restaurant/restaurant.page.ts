import { Component, inject, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import {
  IonHeader, IonToolbar, IonTitle, IonButtons, IonBackButton, IonContent,
  IonList, IonListHeader, IonItem, IonLabel, IonNote, IonBadge, IonButton, IonIcon,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { addOutline, starOutline, timeOutline } from 'ionicons/icons';
import { PriceTagComponent } from '../../components/atoms/price-tag/price-tag.component';
import { MenuService } from '../../services/menu.service';
import { Dish, DishCategory, DISH_CATEGORY_LABELS } from '../../models/dish.model';
import { RatingBadge } from '../../components/atoms/rating-badge/rating-badge';
import { DishCard } from '../../components/organisms/dish-card/dish-card';

// SOLUCIÓ DEL DIA 4 · Carta del restaurant
// De moment mostra sempre el restaurant 1. A la SA3 l'id arribarà de la ruta (restaurant/:id).
const RESTAURANT_ID = 1;

@Component({
  selector: 'app-restaurant',
  imports: [
    DecimalPipe, RouterLink, PriceTagComponent,
    IonHeader, IonToolbar, IonTitle, IonButtons, IonBackButton, IonContent,
    IonList, IonListHeader, IonItem, IonLabel, IonNote, IonBadge, IonButton, IonIcon,
    RatingBadge,
    DishCard
],
  templateUrl: './restaurant.page.html',
  styleUrl: './restaurant.page.scss',
})
export class RestaurantPage {
  private menuService = inject(MenuService);
  quantities = signal<Record<number, number >>({});

  restaurant = this.menuService.getRestaurant(RESTAURANT_ID)!;
  dishes: Dish[] = this.menuService.getDishes(RESTAURANT_ID);
  categories: DishCategory[] = ['starters', 'mains', 'desserts', 'drinks'];
  categoryLabels = DISH_CATEGORY_LABELS;

  constructor(private router: Router) {
    addIcons({ addOutline, starOutline, timeOutline });
  }

  dishesIn(category: DishCategory): Dish[] {
    return this.dishes.filter((d) => d.category === category);
  }

  quantityOf(id: number): number {
    return this.quantities()[id] ?? 0;
  }

  setQuantity(id: number, q: number): void {
    this.quantities.update((current) => ({ ...current, [id]: q }),
      );
  }

  openDish(dish: Dish): void {
    this.router.navigate(['/dish', dish.id]);
  }

}
