export default class UniversityModel {
  id: string;
  name: string;
  location: string;
  director_name: string;

  constructor(
    id: string,
    name: string,
    location: string,
    director_name: string
  ) {
    this.id = id;
    this.name = name;
    this.location = location;
    this.director_name = director_name;
  }

  get universityName() {
    return this.name;
  }

  set universityName(name: string) {
    this.name = name;
  }

  get universityLocation() {
    return this.location;
  }

  set universityLocation(location: string) {
    this.location = location;
  }

  get universityDirectorId() {
    return this.director_name;
  }

  set universityDirectorId(director_name: string) {
    this.director_name = director_name;
  }
}

export { UniversityModel };
