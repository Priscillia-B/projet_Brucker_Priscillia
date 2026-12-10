import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Store } from '@ngxs/store';
import { POLLUTION_TYPE_ICONS } from '../../models/pollution';
import { FavoritesState } from '../../store/favorites/favorites.state';
import { ClearFavorites } from '../../store/favorites/favorites.actions';
import { confirmClearFavorites, showToast } from '../../utils/alerts';
import { PollutionLevelPipe } from '../../pipes/pollution-level-pipe';
import { HighlightPollutionDirective } from '../../directives/highlight-pollution-directive';
import { FavoriteButtonComponent } from '../favorite-button/favorite-button';

@Component({
  selector: 'app-favorites',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DatePipe, RouterLink, PollutionLevelPipe, HighlightPollutionDirective, FavoriteButtonComponent],
  templateUrl: './favorites.html',
  styleUrl: './favorites.scss'
})
export class FavoritesComponent {
  private readonly store = inject(Store);

  readonly favorites = this.store.selectSignal(FavoritesState.getFavorites);
  readonly count = this.store.selectSignal(FavoritesState.countFavorites);

  readonly typeIcons = POLLUTION_TYPE_ICONS;

  async clearAll() {
    if (!(await confirmClearFavorites())) return;

    this.store.dispatch(new ClearFavorites());
    void showToast('Tous vos favoris ont été supprimés', 'info');
  }
}
