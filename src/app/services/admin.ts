import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Student, Teacher } from '../models/acadzone.models';

@Injectable({ providedIn: 'root' })
export class AdminService {
  private http = inject(HttpClient);
  private baseUrl = 'http://localhost:8080/admin';

  // --- Students ---
  addStudent(student: Student): Observable<Student> {
    return this.http.post<Student>(`${this.baseUrl}/addstudent`, student);
  }

  getAllStudents(): Observable<Student[]> {
    return this.http.get<Student[]>(`${this.baseUrl}/getstudents`);
  }

  deleteStudent(id: number): Observable<string> {
    return this.http.delete(`${this.baseUrl}/deletestudent/${id}`, { responseType: 'text' });
  }

  // --- Teachers ---
  addTeacher(teacher: Teacher): Observable<Teacher> {
    return this.http.post<Teacher>(`${this.baseUrl}/addteacher`, teacher);
  }

  getAllTeachers(): Observable<Teacher[]> {
    return this.http.get<Teacher[]>(`${this.baseUrl}/teachers`);
  }

  deleteTeacher(id: number): Observable<string> {
    return this.http.delete(`${this.baseUrl}/deleteteacher/${id}`, { responseType: 'text' });
  }
}