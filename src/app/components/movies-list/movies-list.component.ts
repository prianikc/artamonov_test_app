import {Component, OnDestroy, OnInit} from '@angular/core';
import {MoviesService} from "../../services/movies.service";
import {debounceTime, distinctUntilChanged, Observable, Subject, takeUntil} from "rxjs";
import {Movie} from "../../models/movie";
import {FormControl, Validators} from "@angular/forms";

@Component({
  selector: 'app-movies-list',
  templateUrl: './movies-list.component.html',
  styleUrls: ['./movies-list.component.css']
})
export class MoviesListComponent implements OnInit, OnDestroy {
  public movies$!: Observable<Movie[]>;
  public showAddModal = false;
  private onDestroy$: Subject<void> = new Subject<void>();

  searchControl: FormControl = new FormControl('', [Validators.minLength(3)]);

  constructor(private moviesService: MoviesService) {
  }

  ngOnInit(): void {
    this.movies$ = this.moviesService.getMovies$();
    this.searchControl.valueChanges.pipe(
      takeUntil(this.onDestroy$),
      distinctUntilChanged(),
      debounceTime(500)
    ).subscribe((searchName: string) => {
      if (this.searchControl.valid) {
        this.searchMovie(searchName)
      }
    });
  }

  addMovie(): void {
    this.showAddModal = true;
  }

  onAddMovieClose(name: string | null) {
    this.showAddModal = false;
    if (name) {
      this.moviesService.addMovie(name);
    }
  }

  setAllMoviesOnline(): void {
    this.moviesService.setAllMoviesOnline();
  }

  searchMovie(searchName: string): void {
    if (searchName) {
      this.movies$ = this.moviesService.getMovies$(searchName);
    } else {
      this.movies$ = this.moviesService.getMovies$();
    }
  }

  ngOnDestroy(): void {
    this.onDestroy$.next();
    this.onDestroy$.complete();
  }
}
