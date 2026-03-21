export enum ERole {
  ADMIN = 'ADMIN',
  TEACHER = 'TEACHER',
  STUDENT = 'STUDENT'
}

export interface User {
  id?: number;
  username: string;
  email: string;
  roles?: { id: number, name: ERole }[];
}

export interface Student {
  id?: number;
  name: string;
  rollNo: string;
  user?: User;
  eLibraryAccess: boolean;
  onlineClassInfo: string;
}

export interface Teacher {
  id?: number;
  name: string;
  employeeId: string;
  user?: User;
  subjects: string[];
  classInfo: string;
}

export interface Book {
  id?: number;
  title: string;
  author: string;
  url: string;
}

export interface Exam {
  id?: number;
  subject: string;
  title: string;
  examDate: string;
  totalMarks: number;
  student?: Student;
  teacher?: Teacher;
}

export interface Attendance {
  id?: number;
  student?: Student;
  teacher?: Teacher;
  date: string;
  present: boolean;
}