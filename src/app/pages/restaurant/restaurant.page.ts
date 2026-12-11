import { Component, inject } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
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

  restaurant = this.menuService.getRestaurant(RESTAURANT_ID)!;
  dishes: Dish[] = this.menuService.getDishes(RESTAURANT_ID);
  categories: DishCategory[] = ['starters', 'mains', 'desserts', 'drinks'];
  categoryLabels = DISH_CATEGORY_LABELS;

  constructor() {
    addIcons({ addOutline, starOutline, timeOutline });
  }

  dishesIn(category: DishCategory): Dish[] {
    return this.dishes.filter((d) => d.category === category);
  }

  quantityOf(id:number){
    
  }
}
