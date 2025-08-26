import {Injectable} from '@angular/core';
import {Movie} from "../models/movie";
import {BehaviorSubject, Observable, map} from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class MoviesService {
  private nextId = 1;
  private readonly moviesMockData: Movie[] = [
    {
      id: '1',
      name: 'Интерстеллар',
      isOnline: true
    },
    {
      id: '2',
      name: 'Прометей',
      isOnline: true
    },
    {
      id: '3',
      name: 'марсианин',
      isOnline: true
    }
  ];

  private movies$: BehaviorSubject<Movie[]> = new BehaviorSubject<Movie[]>(this.moviesMockData);

  constructor() {
  }

  getMovies$(searchName: string = ''): Observable<Movie[]> {
    const trimmed = searchName.trim().toLowerCase();
    return this.movies$.asObservable().pipe(
      map((movies) =>
        movies.filter((m) => m.name.toLowerCase().includes(trimmed))
      )
    );
  }

  addMovie(name: string): void {
    const newMovie: Movie = {
      id: this.nextId++,
      name,
      isOnline: false,
    };
    this.movies$.next([...this.movies$.value, newMovie]);
  }

  updateMovie(updated: Movie): void {
    const movies = this.movies$.value.map((m) =>
      m.id === updated.id ? {...m, ...updated} : m
    );
    this.movies$.next(movies);
  }

  deleteMovie(id: number): void {
    const filtered = this.movies$.value.filter((m) => m.id !== id);
    this.movies$.next(filtered);
  }

  setAllMoviesOnline(): void {
    const movies = this.movies$.value.map((m) => {
      return {...m, isOnline: true};
    });
    this.movies$.next(movies);
  }
}
