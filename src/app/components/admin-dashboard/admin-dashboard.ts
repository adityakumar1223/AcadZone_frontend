import { Component, OnInit, inject, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AdminService } from '../../services/admin';
import { Student, Teacher } from '../../models/acadzone.models';
import { NavbarComponent } from '../navbar/navbar';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, NavbarComponent],
  templateUrl: './admin-dashboard.html',
  styleUrls: ['./admin-dashboard.css'],
  encapsulation: ViewEncapsulation.None
})
export class AdminDashboardComponent implements OnInit {
  adminService = inject(AdminService);
  authService = inject(AuthService);

  students: Student[] = [];
  teachers: Teacher[] = [];

  newStudent: Student = { name: '', rollNo: '', eLibraryAccess: false, onlineClassInfo: '' };
  newTeacherForm = { name: '', employeeId: '', subjectsString: '', classInfo: '' };

  // ─── NEW: User Account State ───
  newUserAccount = { username: '', email: '', password: '', role: 'STUDENT' };
  accountSuccess = false;
  accountError = false;
  accountErrorMsg = '';

  // ─── View ───
  currentView: string = 'dashboard';
  studentSearch: string = '';
  teacherSearch: string = '';

  // ─── Toast states ───
  studentSuccess = false;
  studentError = false;
  studentErrorMsg = '';

  teacherSuccess = false;
  teacherError = false;
  teacherErrorMsg = '';

  setView(view: string) {
    this.currentView = view;
    this.clearAllToasts();
  }

  clearAllToasts() {
    this.studentSuccess = this.studentError = false;
    this.teacherSuccess = this.teacherError = false;
    this.accountSuccess = this.accountError = false; // <-- Add this
    this.studentErrorMsg = this.teacherErrorMsg = this.accountErrorMsg = ''; // <-- Update this
  }

  getELibraryCount(): number {
    return this.students.filter(s => s.eLibraryAccess).length;
  }

  getFilteredStudents(): Student[] {
    const q = this.studentSearch.toLowerCase();
    if (!q) return this.students;
    return this.students.filter(s =>
      s.name.toLowerCase().includes(q) || s.rollNo.toLowerCase().includes(q)
    );
  }

  getFilteredTeachers(): Teacher[] {
    const q = this.teacherSearch.toLowerCase();
    if (!q) return this.teachers;
    return this.teachers.filter(t =>
      t.name.toLowerCase().includes(q) || t.employeeId.toLowerCase().includes(q)
    );
  }

  ngOnInit() {
    this.loadStudents();
    this.loadTeachers();
  }

  // ─── STUDENTS ───
  loadStudents() {
    this.adminService.getAllStudents().subscribe({
      next: (data) => this.students = data,
      error: (err) => {
        console.error(err);
        // Show error in student directory if backend is down
        this.studentError = true;
        this.studentErrorMsg = 'Could not connect to server. Please make sure the backend is running.';
      }
    });
  }

  // ─── SYSTEM ACCOUNTS ───
  createUserAccount() {
    this.clearAllToasts();
    this.authService.register(this.newUserAccount).subscribe({
      next: (res) => {
        this.accountSuccess = true;
        this.newUserAccount = { username: '', email: '', password: '', role: 'STUDENT' };
        
        // Refresh the tables behind the scenes since the backend auto-creates profiles now
        this.loadStudents(); 
        this.loadTeachers();
        
        setTimeout(() => { 
          this.accountSuccess = false; 
          this.setView('dashboard'); 
        }, 2000);
      },
      error: (err) => {
        this.accountError = true;
        this.accountErrorMsg = err.error || '⚠️ Failed to create user account. Email or Username may already exist.';
      }
    });
  }

  

  addStudent() {
    this.clearAllToasts();
    this.adminService.addStudent(this.newStudent).subscribe({
      next: () => {
        this.studentSuccess = true;
        this.newStudent = { name: '', rollNo: '', eLibraryAccess: false, onlineClassInfo: '' };
        this.loadStudents();
        setTimeout(() => { this.studentSuccess = false; this.setView('students'); }, 1500);
      },
      error: (err) => {
        this.studentError = true;
        this.studentErrorMsg = this.getErrorMessage(err, 'Failed to add student. Please make sure the backend server is running.');
      }
    });
  }

  deleteStudent(id: number | undefined) {
    if (id && confirm('Are you sure you want to delete this student?')) {
      this.adminService.deleteStudent(id).subscribe({
        next: () => this.loadStudents(),
        error: (err) => {
          this.studentError = true;
          this.studentErrorMsg = this.getErrorMessage(err, 'Failed to delete student. Backend may be offline.');
        }
      });
    }
  }

  // ─── TEACHERS ───
  loadTeachers() {
    this.adminService.getAllTeachers().subscribe({
      next: (data) => this.teachers = data,
      error: (err) => {
        console.error(err);
        this.teacherError = true;
        this.teacherErrorMsg = 'Could not connect to server. Please make sure the backend is running.';
      }
    });
  }

  addTeacher() {
    this.clearAllToasts();
    const teacherData: Teacher = {
      name: this.newTeacherForm.name,
      employeeId: this.newTeacherForm.employeeId,
      classInfo: this.newTeacherForm.classInfo,
      subjects: this.newTeacherForm.subjectsString.split(',').map(s => s.trim())
    };
    this.adminService.addTeacher(teacherData).subscribe({
      next: () => {
        this.teacherSuccess = true;
        this.newTeacherForm = { name: '', employeeId: '', subjectsString: '', classInfo: '' };
        this.loadTeachers();
        setTimeout(() => { this.teacherSuccess = false; this.setView('teachers'); }, 1500);
      },
      error: (err) => {
        this.teacherError = true;
        this.teacherErrorMsg = this.getErrorMessage(err, 'Failed to add teacher. Please make sure the backend server is running.');
      }
    });
  }

  deleteTeacher(id: number | undefined) {
    if (id && confirm('Are you sure you want to delete this teacher?')) {
      this.adminService.deleteTeacher(id).subscribe({
        next: () => this.loadTeachers(),
        error: (err) => {
          this.teacherError = true;
          this.teacherErrorMsg = this.getErrorMessage(err, 'Failed to delete teacher. Backend may be offline.');
        }
      });
    }
  }

  // ─── Error Message Helper ───
  private getErrorMessage(err: any, fallback: string): string {
    if (err.status === 0) {
      return '⚠️ Cannot connect to server. Please make sure the backend is running on the correct port.';
    } else if (err.status === 400) {
      return '⚠️ Invalid data. Please check all fields and try again.';
    } else if (err.status === 404) {
      return '⚠️ Resource not found. The item may not exist.';
    } else if (err.status === 500) {
      return '⚠️ Server error. Something went wrong on the backend.';
    }
    return `⚠️ ${fallback}`;
  }
}