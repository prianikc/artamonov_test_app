import {NgModule} from '@angular/core';
import {BrowserModule} from "@angular/platform-browser";
import {ReactiveFormsModule} from "@angular/forms";

import {AppComponent} from './app.component';
import {components} from './components';

@NgModule({
  declarations: [AppComponent, ...components],
  bootstrap: [AppComponent],
  imports: [BrowserModule, ReactiveFormsModule]
})
export class AppModule {
}
