import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login';
import { AdminDashboardComponent } from './components/admin-dashboard/admin-dashboard';
import { TeacherDashboardComponent } from './components/teacher-dashboard/teacher-dashboard';
import { StudentDashboardComponent } from './components/student-dashboard/student-dashboard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'admin', component: AdminDashboardComponent },
  { path: 'teacher', component: TeacherDashboardComponent },
  { path: 'student', component: StudentDashboardComponent }
];