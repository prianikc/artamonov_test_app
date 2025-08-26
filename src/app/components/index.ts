import {MoviesListComponent} from "./movies-list/movies-list.component";
import {MovieComponent} from "./movie/movie.component";
import {CardComponent} from "./card/card.component";
import {AddMovieModalComponent} from "./add-movie-modal/add-movie-modal.component";

export const components: any[] = [
  MoviesListComponent, MovieComponent, CardComponent, AddMovieModalComponent
]
export * from './movies-list/movies-list.component';
export * from './movie/movie.component';
export * from "./card/card.component";
export * from "./add-movie-modal/add-movie-modal.component";
