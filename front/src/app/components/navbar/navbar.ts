import { ChangeDetectionStrategy, Component, inject, Signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { Store } from '@ngxs/store';
import { AuthState } from '../../store/auth/auth.state';
import { UserProfile } from '../../store/auth/auth.model';
import { Login, Logout } from '../../store/auth/auth.actions';
import { FavoritesState } from '../../store/favorites/favorites.state';

@Component({
  selector: 'app-navbar',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss'
})
export class NavbarComponent {
  private readonly router = inject(Router);
  private readonly store = inject(Store);

  readonly user: Signal<UserProfile | null> = this.store.selectSignal(AuthState.user);
  readonly username = this.store.selectSignal(AuthState.username);
  readonly favoritesCount = this.store.selectSignal(FavoritesState.countFavorites);

  async logout() {
    const user = this.user();
    this.store.dispatch(new Logout());
    const left = await this.router.navigate(['/login']);
    if (!left && user) this.store.dispatch(new Login(user));
  }
}
