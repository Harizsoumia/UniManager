export default class StudentModel {
  id: string;
  name: string;
  email: string;
  year_id: string;

  constructor(id: string, name: string, email: string, year_id: string) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.year_id = year_id;
  }

  get studentName() {
    return this.name;
  }

  set studentName(name: string) {
    this.name = name;
  }

  get studentEmail() {
    return this.email;
  }

  set studentEmail(email: string) {
    this.email = email;
  }

  get studentYearId() {
    return this.year_id;
  }

  set studentYearId(year_id: string) {
    this.year_id = year_id;
  }
}
export { StudentModel };
