# FoodNow · Solució del dia 4 (només per al professor)

Estat esperat al final del dimecres 2/12 (dues sessions):

- **Sessió 1:** inventari de components (`docs/s2-component-inventory.md`) i l'àtom `PriceTag` (`components/atoms/price-tag/`), usat a la Carta i al Detall de plat.
- **Sessió 2:** la molècula `QuantityStepper` (`components/molecules/quantity-stepper/`) amb `input()`, `output()` i límits, provada a la Guia d'estil amb `[(quantity)]`.

La Carta encara no fa servir `QuantityStepper`: això, amb `DishCard`, és del dia 5.

## Correcció per passos (numeració de la fitxa)

| Pas | Què s'espera | On mirar-ho |
| --- | --- | --- |
| 1-3 · Inventari | Almenys 3 àtoms, 2 molècules i 2 organismes, amb on apareixen i inputs previstos | `docs/s2-component-inventory.md` |
| 4-6 · `PriceTag` | `amount` obligatori, `size` per defecte `'md'`, mides amb tokens | `atoms/price-tag/` |
| 7-8 · Usar-lo | Carta i Detall sense el *pipe* `currency` | `restaurant.page.html`, `dish.page.html` |
| 9-10 · Entrades i eixida | `quantity`, `min`, `max` amb valor per defecte; `label` obligatori; `quantityChange`; els mètodes emeten | `quantity-stepper.component.ts` |
| 11 · Prevenció d'errors | `canDecrease` / `canIncrease` amb `computed()` i `[disabled]` | `quantity-stepper.component.ts` |
| 12 · Accessibilitat | `aria-label` als botons, `aria-live` al número, 44 px | `.html` i `.scss` |
| 13 · Prova | `[(quantity)]="demoQuantity"` a la Guia d'estil, de 0 a 10 | `style-guide.page.*` |

## Convenció de noms

Tot el codi (variables, funcions, classes, components, fitxers i carpetes) va en **anglés**. Els comentaris, els textos que veu l'usuari i la documentació van en **valencià**.
