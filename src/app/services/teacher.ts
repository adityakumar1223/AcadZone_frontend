import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Attendance, Book, Exam } from '../models/acadzone.models';

@Injectable({ providedIn: 'root' })
export class TeacherService {
  private http = inject(HttpClient);
  private baseUrl = 'http://localhost:8080/teacher';

  // --- Attendance ---
  markAttendance(attendance: Attendance): Observable<Attendance> {
    return this.http.post<Attendance>(`${this.baseUrl}/attendance`, attendance);
  }

  getAttendanceByTeacher(teacherId: number): Observable<Attendance[]> {
    return this.http.get<Attendance[]>(`${this.baseUrl}/attendance/${teacherId}`);
  }

  // --- Books ---
  uploadBook(book: Book): Observable<Book> {
    return this.http.post<Book>(`${this.baseUrl}/book`, book);
  }

  getAllBooks(): Observable<Book[]> {
    return this.http.get<Book[]>(`${this.baseUrl}/books`);
  }

  // --- Exams ---
  addExam(exam: Exam): Observable<Exam> {
    return this.http.post<Exam>(`${this.baseUrl}/exam`, exam);
  }

  getExamsByTeacher(teacherId: number): Observable<Exam[]> {
    return this.http.get<Exam[]>(`${this.baseUrl}/exams/${teacherId}`);
  }
}