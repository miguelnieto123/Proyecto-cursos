import { Injectable } from '@angular/core';

export interface Course {
  nombre: string;
  duracion: number;
  nivel: string;
  estado: string;
}

@Injectable({
  providedIn: 'root'
})
export class CourseService {

  private courses: Course[] = [];

  getCourses(): Course[] {
    return this.courses;
  }

  addCourse(course: Course) {
    this.courses.push(course);
  }

  deleteCourse(index: number) {
    this.courses.splice(index, 1);
  }

  toggleEstado(index: number) {
    if (this.courses[index].estado === 'Activo') {
      this.courses[index].estado = 'Inactivo';
    } else {
      this.courses[index].estado = 'Activo';
    }
  }
}
