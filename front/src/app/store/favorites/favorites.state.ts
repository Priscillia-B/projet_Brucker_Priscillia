import { Injectable } from '@angular/core';
import { Action, Selector, State, StateContext } from '@ngxs/store';
import { Pollution } from '../../models/pollution';
import { AddFavorite, ClearFavorites, RemoveFavorite, ToggleFavorite } from './favorites.actions';

export interface FavoritesStateModel {
  items: Pollution[];
}

@State<FavoritesStateModel>({
  name: 'favorites', 
  defaults: { items: [] }
})
@Injectable()
export class FavoritesState {

  // Selectors 
  @Selector()
  static getFavorites(state: FavoritesStateModel): Pollution[] {
    return state.items;
  }

  @Selector()
  static countFavorites(state: FavoritesStateModel): number {
    return state.items.length;
  }

  @Selector()
  static isFavorite(state: FavoritesStateModel): (id: number | string) => boolean {
    return (id) => state.items.some(p => p.id === id);
  }

  // Actions
  @Action(AddFavorite)
  add(ctx: StateContext<FavoritesStateModel>, action: AddFavorite) {
    const { items } = ctx.getState();
    if (items.some(p => p.id === action.payload.id)) return; 

    ctx.patchState({ items: [...items, action.payload] });
  }

  @Action(RemoveFavorite)
  remove(ctx: StateContext<FavoritesStateModel>, action: RemoveFavorite) {
    const { items } = ctx.getState();
    ctx.patchState({ items: items.filter(p => p.id !== action.pollutionId) });
  }

  @Action(ClearFavorites)
  clear(ctx: StateContext<FavoritesStateModel>) {
    ctx.setState({ items: [] });
  }

  @Action(ToggleFavorite)
  toggle(ctx: StateContext<FavoritesStateModel>, action: ToggleFavorite) {
    const pollution = action.payload;
    const alreadyFavorite = ctx.getState().items.some(p => p.id === pollution.id);

    return ctx.dispatch(
      alreadyFavorite ? new RemoveFavorite(pollution.id!) : new AddFavorite(pollution)
    );
  }
}
