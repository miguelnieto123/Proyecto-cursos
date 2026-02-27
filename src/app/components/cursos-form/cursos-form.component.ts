import { Component } from '@angular/core';
import { Course, CourseService } from '../../services/course.service';
@Component({
  selector: 'app-course-form',
  templateUrl: '../cursos-form/cursos-form.component.html'
})
export class CourseFormComponent {

  nombre: string = '';
  duracion: number = 0;
  nivel: string = 'Básico';

  constructor(private courseService: CourseService) {}

  agregarCurso() {

    const nuevoCurso: Course = {
      nombre: this.nombre,
      duracion: this.duracion,
      nivel: this.nivel,
      estado: 'Activo'
    };

    this.courseService.addCourse(nuevoCurso);

    this.nombre = '';
    this.duracion = 0;
    this.nivel = 'Básico';
  }
}
