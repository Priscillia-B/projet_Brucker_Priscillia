import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { PollutionService } from '../../services/pollution';
import { mapUrl, Pollution } from '../../models/pollution';
import { confirmDelete, showError } from '../../utils/alerts';
import { PollutionLevelPipe } from '../../pipes/pollution-level-pipe';
import { HighlightPollutionDirective } from '../../directives/highlight-pollution-directive';
import { Store } from '@ngxs/store';
import { FavoriteButtonComponent } from '../favorite-button/favorite-button';
import { RemoveFavorite } from '../../store/favorites/favorites.actions';

@Component({
  selector: 'app-pollution-detail',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DatePipe, RouterLink, PollutionLevelPipe, HighlightPollutionDirective, FavoriteButtonComponent],
  templateUrl: './pollution-detail.html',
  styleUrl: './pollution-detail.scss'
})
export class PollutionDetailComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly pollutionService = inject(PollutionService);
  private readonly store = inject(Store);

  pollution = signal<Pollution | null>(null);
  isLoading = signal(true);

  readonly mapUrl = mapUrl;

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.pollutionService.getPollutionById(id).subscribe({
      next: (data) => {
        this.pollution.set(data);
        this.isLoading.set(false);
      },
      error: () => this.isLoading.set(false)
    });
  }

  async deletePollution(id: number) {
    if (!(await confirmDelete())) return;

    this.pollutionService.deletePollution(id).subscribe({
      next: () => {
        this.store.dispatch(new RemoveFavorite(id));
        void this.router.navigate(['/pollutions']);
      },
      error: () => void showError('La suppression a échoué.')
    });
  }
}
