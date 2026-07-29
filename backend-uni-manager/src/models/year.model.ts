export default class YearModel {
  id: string;
  name: string;
  department_id: string;

  constructor(id: string, name: string, department_id: string) {
    this.id = id;
    this.name = name;
    this.department_id = department_id;
  }

  get yearName() {
    return this.name;
  }

  set yearName(name: string) {
    this.name = name;
  }

  get departmentId() {
    return this.department_id;
  }

  set departmentId(department_id: string) {
    this.department_id = department_id;
  }

  get year_id() {
    return this.id;
  }

  set year_id(id: string) {
    this.id = id;
  }
}

export { YearModel };
