export default class ModuleModel {
  id: string;
  name: string;
  year_id: string;

  constructor(id: string, name: string, year_id: string) {
    this.id = id;
    this.name = name;
    this.year_id = year_id;
  }

  get moduleName() {
    return this.name;
  }

  set moduleName(name: string) {
    this.name = name;
  }

  get moduleYearId() {
    return this.year_id;
  }

  set moduleYearId(year_id: string) {
    this.year_id = year_id;
  }

  set moduleId(id: string) {
    this.id = id;
  }

  get moduleId() {
    return this.id;
  }
}

export { ModuleModel };
