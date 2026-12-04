import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { Store } from '@ngxs/store';
import { Pollution } from '../../models/pollution';
import { FavoritesState } from '../../store/favorites/favorites.state';
import { ToggleFavorite } from '../../store/favorites/favorites.actions';
import { showToast } from '../../utils/alerts';


@Component({
  selector: 'app-favorite-button',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './favorite-button.html'
})
export class FavoriteButtonComponent {
  private readonly store = inject(Store);

  readonly pollution = input.required<Pollution>();
  readonly variant = input<'icon' | 'full'>('icon');

  private readonly isFavoriteFn = this.store.selectSignal(FavoritesState.isFavorite);

  readonly isFavorite = computed(() => {
    const checkFavorite = this.isFavoriteFn();
    const pollutionId = this.pollution().id!;
    return checkFavorite(pollutionId);
  });

  toggle(event: Event) {
    event.stopPropagation();

    const wasFavorite = this.isFavorite();
    this.store.dispatch(new ToggleFavorite(this.pollution()));

    void showToast(
      wasFavorite ? 'Retiré des favoris' : 'Ajouté aux favoris',
      wasFavorite ? 'info' : 'success'
    );
  }
}
