export default class DepartmentModel {
  id: string;
  name: string;
  faculty_id: string;

  constructor(id: string, name: string, faculty_id: string) {
    this.id = id;
    this.name = name;
    this.faculty_id = faculty_id;
  }

  get departmentName() {
    return this.name;
  }

  set departmentName(name: string) {
    this.name = name;
  }

  get facultyId() {
    return this.faculty_id;
  }

  set facultyId(faculty_id: string) {
    this.faculty_id = faculty_id;
  }

  get departmentId() {
    return this.id;
  }

  set departmentId(id: string) {
    this.id = id;
  }
}

export { DepartmentModel };
