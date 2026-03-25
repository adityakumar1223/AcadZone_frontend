import { Component, OnInit, inject, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StudentService } from '../../services/student';
import { Exam, Book, Attendance } from '../../models/acadzone.models';
import { NavbarComponent } from '../navbar/navbar';

@Component({
  selector: 'app-student-dashboard',
  standalone: true,
  imports: [CommonModule, NavbarComponent],
  templateUrl: './student-dashboard.html',
  styleUrls: ['./student-dashboard.css'],
  encapsulation: ViewEncapsulation.None
})
export class StudentDashboardComponent implements OnInit {
  studentService = inject(StudentService);

  exams: Exam[] = [];
  books: Book[] = [];
  attendanceRecords: Attendance[] = [];
  currentStudentId: number = 6;

  /// ─── View ───
  currentView: string = 'dashboard';
  
  setView(view: string) { 
    this.currentView = view; 
    this.clearErrors(); 

    // NEW: Fire a fresh GET request to the backend based on the tab clicked
    if (view === 'attendance' || view === 'dashboard') {
      this.loadAttendance(); // This will hit http://localhost:8080/student/attendance/{id}
    }
    if (view === 'exams' || view === 'dashboard') {
      this.loadExams();
    }
    if (view === 'elibrary' || view === 'dashboard') {
      this.loadBooks();
    }
  }

  // ─── Error States ───
  examsError = false;
  examsErrorMsg = '';
  attendanceError = false;
  attendanceErrorMsg = '';
  booksError = false;
  booksErrorMsg = '';

  clearErrors() {
    this.examsError = this.attendanceError = this.booksError = false;
    this.examsErrorMsg = this.attendanceErrorMsg = this.booksErrorMsg = '';
  }

  // ─── Helpers ───
  getPresentCount(): number { return this.attendanceRecords.filter(r => r.present).length; }
  getAttendancePercent(): number {
    if (!this.attendanceRecords.length) return 0;
    return Math.round((this.getPresentCount() / this.attendanceRecords.length) * 100);
  }

  ngOnInit() { this.loadExams(); this.loadBooks(); this.loadAttendance(); }

  loadExams() {
    this.studentService.getExams().subscribe({
      next: (data) => { this.exams = data; this.examsError = false; },
      error: (err) => {
        this.examsError = true;
        this.examsErrorMsg = this.getErrorMessage(err, 'Failed to load exams.');
      }
    });
  }

  loadBooks() {
    this.studentService.getBooks().subscribe({
      next: (data) => { this.books = data; this.booksError = false; },
      error: (err) => {
        this.booksError = true;
        this.booksErrorMsg = this.getErrorMessage(err, 'Failed to load books.');
      }
    });
  }

  loadAttendance() {
    this.studentService.getAttendance(this.currentStudentId).subscribe({
      next: (data) => { this.attendanceRecords = data; this.attendanceError = false; },
      error: (err) => {
        this.attendanceError = true;
        this.attendanceErrorMsg = this.getErrorMessage(err, 'Failed to load attendance records.');
      }
    });
  }

  private getErrorMessage(err: any, fallback: string): string {
    if (err.status === 0) return '⚠️ Cannot connect to server. Please make sure the backend is running.';
    if (err.status === 404) return '⚠️ Data not found on server.';
    if (err.status === 500) return '⚠️ Server error. Something went wrong on the backend.';
    return `⚠️ ${fallback}`;
  }
}