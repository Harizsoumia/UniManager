export default class NoteModel {
  id: string;
  student_id: string;
  module_id: string;
  grade?: number;

  constructor(id: string, student_id: string, module_id: string, grade?: number) {
    this.id = id;
    this.student_id = student_id;
    this.module_id = module_id;
    this.grade = grade;
  }

  get noteStudentId() {
    return this.student_id;
  }

  set noteStudentId(student_id: string) {
    this.student_id = student_id;
  }

  get noteModuleId() {
    return this.module_id;
  }
  set noteModuleId(module_id: string) {
    this.module_id = module_id;
  }

  get noteGrade() {
    return this.grade;
  }

  set noteGrade(grade: number | undefined) {
    this.grade = grade;
  }

  set noteId(id: string) {
    this.id = id;
  }
  get noteId() {
    return this.id;
  }
}
export { NoteModel };
