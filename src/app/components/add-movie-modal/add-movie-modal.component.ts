import {Component, EventEmitter, Output} from '@angular/core';
import {FormBuilder, Validators} from "@angular/forms";

@Component({
  selector: 'app-add-movie-modal',
  templateUrl: './add-movie-modal.component.html',
  styleUrls: ['./add-movie-modal.component.css']
})
export class AddMovieModalComponent {

  @Output() close = new EventEmitter<string | null>();

  form = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(1)]],
  });

  constructor(private fb: FormBuilder) {
  }

  save() {
    if (this.form.valid) {
      const name = this.form.value.name?.trim();
      this.close.emit(name);
      this.form.reset();
    }
  }

  cancel() {
    this.close.emit(null);
    this.form.reset();
  }

}
