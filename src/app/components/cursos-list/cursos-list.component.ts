import { Component } from '@angular/core';
import { CourseService } from '../../services/course.service';

@Component({
  selector: 'app-course-list',
  templateUrl: '../cursos-list/cursos-list.component.html',
  styleUrls: ['../cursos-list/cursos-list.component.scss']
})
export class CursosListComponent {

  constructor(public courseService: CourseService) {}

  eliminarCurso(index: number) {
    this.courseService.deleteCourse(index);
  }

  cambiarEstado(index: number) {
    this.courseService.toggleEstado(index);
  }
}
