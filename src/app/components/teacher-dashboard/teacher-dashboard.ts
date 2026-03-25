import { Component, OnInit, inject, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TeacherService } from '../../services/teacher';
import { Book, Exam, Attendance } from '../../models/acadzone.models';
import { NavbarComponent } from '../navbar/navbar';

@Component({
  selector: 'app-teacher-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, NavbarComponent],
  templateUrl: './teacher-dashboard.html',
  styleUrls: ['./teacher-dashboard.css'],
  encapsulation: ViewEncapsulation.None
})
export class TeacherDashboardComponent implements OnInit {
  teacherService = inject(TeacherService);

  books: Book[] = [];
  exams: Exam[] = [];

  newBook: Book = { title: '', author: '', url: '' };
  newExam: any = { subject: '', title: '', examDate: '', totalMarks: 100, studentId: null, teacherId: 1 };
  newAttendance: any = { studentId: null, teacherId: 1, date: '', present: true };

  // ─── View ───
  currentView: string = 'dashboard';
  setView(view: string) { this.currentView = view; this.clearAllToasts(); }

  // ─── Toast / Error States ───
  examSuccess = false;
  examError = false;
  examErrorMsg = '';

  attendanceSuccess = false;
  attendanceError = false;
  attendanceErrorMsg = '';

  bookSuccess = false;
  bookError = false;
  bookErrorMsg = '';

  booksLoadError = false;
  booksLoadErrorMsg = '';
  examsLoadError = false;
  examsLoadErrorMsg = '';

  clearAllToasts() {
    this.examSuccess = this.examError = false;
    this.attendanceSuccess = this.attendanceError = false;
    this.bookSuccess = this.bookError = false;
    this.examErrorMsg = this.attendanceErrorMsg = this.bookErrorMsg = '';
  }

  ngOnInit() { this.loadBooks(); this.loadExams(); }

  // ─── BOOKS ───
  loadBooks() {
    this.teacherService.getAllBooks().subscribe({
      next: (data) => { this.books = data; this.booksLoadError = false; },
      error: (err) => {
        this.booksLoadError = true;
        this.booksLoadErrorMsg = this.getErrorMessage(err, 'Failed to load books.');
      }
    });
  }

  addBook() {
    this.clearAllToasts();
    this.teacherService.uploadBook(this.newBook).subscribe({
      next: () => {
        this.bookSuccess = true;
        this.newBook = { title: '', author: '', url: '' };
        this.loadBooks();
        setTimeout(() => this.bookSuccess = false, 3000);
      },
      error: (err) => {
        this.bookError = true;
        this.bookErrorMsg = this.getErrorMessage(err, 'Failed to upload book.');
      }
    });
  }

  // ─── EXAMS ───
  loadExams() {
    this.teacherService.getExamsByTeacher(1).subscribe({
      next: (data) => { this.exams = data; this.examsLoadError = false; },
      error: (err) => {
        this.examsLoadError = true;
        this.examsLoadErrorMsg = this.getErrorMessage(err, 'Failed to load exams.');
      }
    });
  }

  addExam() {
    this.clearAllToasts();
    const examPayload: Exam = {
      subject: this.newExam.subject,
      title: this.newExam.title,
      examDate: this.newExam.examDate,
      totalMarks: this.newExam.totalMarks,
      student: { id: this.newExam.studentId, name: '', rollNo: '', eLibraryAccess: false, onlineClassInfo: '' },
      teacher: { id: this.newExam.teacherId, name: '', employeeId: '', subjects: [], classInfo: '' }
    };
    this.teacherService.addExam(examPayload).subscribe({
      next: () => {
        this.examSuccess = true;
        this.newExam = { subject: '', title: '', examDate: '', totalMarks: 100, studentId: null, teacherId: 1 };
        this.loadExams();
        setTimeout(() => { this.examSuccess = false; this.setView('exams-list'); }, 1500);
      },
      error: (err) => {
        this.examError = true;
        if (err.status === 0) {
          this.examErrorMsg = '⚠️ Cannot connect to server. Please make sure the backend is running.';
        } else if (err.status === 404) {
          this.examErrorMsg = '⚠️ Student ID not found. Make sure this student exists in the system.';
        } else if (err.status === 400) {
          this.examErrorMsg = '⚠️ Invalid data. Please check all fields and try again.';
        } else {
          this.examErrorMsg = '⚠️ Failed to schedule exam. Backend may be offline.';
        }
      }
    });
  }

  // ─── ATTENDANCE ───
  markAttendance() {
    this.clearAllToasts();
    
    // NEW: Send a flat JSON object that perfectly matches your backend AttendanceRequestDTO
    const attendancePayload = {
      studentId: this.newAttendance.studentId,
      teacherId: this.newAttendance.teacherId || 1, // Fallback to 1 if missing
      date: this.newAttendance.date,
      present: this.newAttendance.present
    };

    this.teacherService.markAttendance(attendancePayload).subscribe({
      next: () => {
        this.attendanceSuccess = true;
        // Reset the form
        this.newAttendance = { studentId: null, teacherId: 1, date: '', present: true };
        setTimeout(() => this.attendanceSuccess = false, 3000);
      },
      error: (err) => {
        this.attendanceError = true;
        if (err.status === 0) {
          this.attendanceErrorMsg = '⚠️ Cannot connect to server. Please make sure the backend is running.';
        } else if (err.status === 404) {
          this.attendanceErrorMsg = '⚠️ Student or Teacher ID not found in the database.';
        } else if (err.status === 405) {
           // Catches the Method Not Allowed GET error just in case
          this.attendanceErrorMsg = '⚠️ Routing error. Check if your IDs are missing.';
        } else {
          this.attendanceErrorMsg = '⚠️ Failed to mark attendance. Check your backend console for details.';
        }
      }
    });
  }

  private getErrorMessage(err: any, fallback: string): string {
    if (err.status === 0) return '⚠️ Cannot connect to server. Please make sure the backend is running.';
    if (err.status === 404) return '⚠️ Resource not found on server.';
    if (err.status === 400) return '⚠️ Invalid data submitted.';
    if (err.status === 500) return '⚠️ Server error. Something went wrong on the backend.';
    return `⚠️ ${fallback}`;
  }
}