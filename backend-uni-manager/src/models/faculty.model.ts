export default class FacultyModel {
  id: string;
  name: string;
  university_id: string;

  constructor(id: string, name: string, university_id: string) {
    this.id = id;
    this.name = name;
    this.university_id = university_id;
  }

  get facultyName() {
    return this.name;
  }

  set facultyName(name: string) {
    this.name = name;
  }

  get facultyUniversityId() {
    return this.university_id;
  }

  set facultyUniversityId(university_id: string) {
    this.university_id = university_id;
  }

  get facultyId() {
    return this.id;
  }

  set facultyId(id: string) {
    this.id = id;
  }
}

export { FacultyModel };
