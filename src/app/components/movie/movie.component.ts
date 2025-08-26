import {ChangeDetectionStrategy, Component, Input, OnInit, OnChanges, SimpleChanges} from '@angular/core';
import {Movie} from "../../models/movie";
import {MoviesService} from "../../services/movies.service";
import {FormControl} from "@angular/forms";

@Component({
  selector: 'app-movie',
  templateUrl: './movie.component.html',
  styleUrls: ['./movie.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MovieComponent implements OnInit, OnChanges {
  @Input() movie!: Movie;
  checkboxControl: FormControl = new FormControl();

  constructor(private moviesService: MoviesService) {
  }

  ngOnChanges(changes: SimpleChanges) {
    if (this.movie) {
      this.checkboxControl.setValue(this.movie.isOnline);
    }
  }

  ngOnInit(): void {
    this.checkboxControl.valueChanges.subscribe((value: boolean) => {
      this.updateMovie(value);
    })
  }

  updateMovie(value: boolean): void {
    this.movie.isOnline = value;
    this.moviesService.updateMovie(this.movie)
  }

  delete() {
    this.moviesService.deleteMovie(this.movie.id);
  }

  /** Переключаем статус “онлайн” */
  toggleOnline() {
    const updated = { ...this.movie, isOnline: !this.movie.isOnline };
    this.moviesService.updateMovie(updated);
    this.movie = updated; // обновляем локальную копию
  }

}
