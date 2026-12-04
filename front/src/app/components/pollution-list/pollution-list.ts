import { ChangeDetectionStrategy, Component, inject, OnInit, signal, computed } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ReactiveFormsModule, FormControl, FormGroup } from '@angular/forms';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { PollutionService } from '../../services/pollution';
import { Pollution, POLLUTION_TYPE_ICONS, POLLUTION_TYPES } from '../../models/pollution';
import { confirmDelete, showError } from '../../utils/alerts';
import { PollutionLevelPipe } from '../../pipes/pollution-level-pipe';
import { HighlightPollutionDirective } from '../../directives/highlight-pollution-directive';
import { Store } from '@ngxs/store';
import { FavoriteButtonComponent } from '../favorite-button/favorite-button';
import { RemoveFavorite } from '../../store/favorites/favorites.actions';
import { FavoritesState } from '../../store/favorites/favorites.state';

@Component({
  selector: 'app-pollution-list',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DatePipe, RouterLink, ReactiveFormsModule, PollutionLevelPipe, HighlightPollutionDirective, FavoriteButtonComponent],
  templateUrl: './pollution-list.html',
  styleUrl: './pollution-list.scss'
})
export class PollutionListComponent implements OnInit {
  private readonly pollutionService = inject(PollutionService);
  private readonly store = inject(Store);

  pollutions = signal<Pollution[]>([]);
  isLoading = signal(true);
  errorMessage = signal<string | null>(null);

  readonly typesPollution = POLLUTION_TYPES;
  readonly typeIcons = POLLUTION_TYPE_ICONS;

  private readonly isFavorite = this.store.selectSignal(FavoritesState.isFavorite);
  readonly favoritesCount = this.store.selectSignal(FavoritesState.countFavorites);

  filters = new FormGroup({
    search: new FormControl('', { nonNullable: true }),
    types: new FormControl<string[]>([], { nonNullable: true }), // plusieurs types possibles
    dateFrom: new FormControl('', { nonNullable: true }),
    dateTo: new FormControl('', { nonNullable: true }),
    onlyFavorites: new FormControl(false, { nonNullable: true })
  });

  private readonly filterValues = toSignal(
    this.filters.valueChanges.pipe(map(() => this.filters.getRawValue())),
    { initialValue: this.filters.getRawValue() }
  );

  hasActiveFilters = computed(() => {
    const { search, types, dateFrom, dateTo, onlyFavorites } = this.filterValues();
    return !!(search || dateFrom || dateTo || types.length || onlyFavorites);
  });

  filteredPollutions = computed(() => {
    const { search, types, dateFrom, dateTo, onlyFavorites } = this.filterValues();
    const text = search.trim().toLowerCase();
    const isFavorite = this.isFavorite();

    return this.pollutions().filter(p => {
      const matchText = !text ||
        p.titre.toLowerCase().includes(text) ||
        p.lieu.toLowerCase().includes(text);
      const matchType = types.length === 0 || types.includes(p.type);
      const matchFrom = !dateFrom || p.date >= dateFrom;
      const matchTo = !dateTo || p.date <= dateTo;
      const matchFavorite = !onlyFavorites || isFavorite(p.id!);

      return matchText && matchType && matchFrom && matchTo && matchFavorite;
    });
  });

  ngOnInit() {
    this.pollutionService.getPollutions().subscribe({
      next: (data) => {
        this.pollutions.set(data);
        this.isLoading.set(false);
      },
      error: () => {
        this.errorMessage.set('Impossible de charger les pollutions.');
        this.isLoading.set(false);
      }
    });
  }

  resetFilters() {
    this.filters.reset();
  }

  toggleType(type: string) {
    const control = this.filters.controls.types;
    control.setValue(
      control.value.includes(type)
        ? control.value.filter(t => t !== type)
        : [...control.value, type]
    );
  }

  async deletePollution(id: number) {
    if (!(await confirmDelete())) return;

    this.pollutionService.deletePollution(id).subscribe({
      next: () => {
        this.pollutions.update(list => list.filter(p => p.id !== id));
        this.store.dispatch(new RemoveFavorite(id)); 
      },
      error: () => void showError('La suppression a échoué.')
    });
  }
}
