import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { CourseFormComponent } from './components/cursos-form/cursos-form.component';
import { CursosListComponent } from './components/cursos-list/cursos-list.component';

@NgModule({
  declarations: [
    AppComponent,
    CourseFormComponent,
    CursosListComponent
  ],
  imports: [
    BrowserModule,
    FormsModule   
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
