import {
  BrowserRouter as BrowserRouter,
  Route,
  Routes,
} from "react-router-dom";
import HomePage from "./pages/home";
import StudentPage from "./pages/student";
import FacultyPage from "./pages/faculty";
import ModulePage from "./pages/module";
import NotePage from "./pages/note";
import DepartementPage from "./pages/departement";
import Header from "./components/Home/Header/page";
import UniversityPage from "./pages/university";
import YearPage from "./pages/year";

export default function App() {
  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Universities", href: "/universities" },
    { name: "Faculties", href: "/faculties" },
    { name: "Departments", href: "/departments" },
    { name: "Students", href: "/students" },
    { name: "Notes", href: "/notes" },
    { name: "Modules", href: "/modules" },
    { name: "Years", href: "/years" },
  ];
  return (
    <>
      <BrowserRouter>
        <Header navLinks={navLinks} />
        <div className="pt-20">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/universities" element={<UniversityPage />} />
            <Route path="/departments" element={<DepartementPage />} />
            <Route path="/faculties" element={<FacultyPage />} />
            <Route path="/students" element={<StudentPage />} />
            <Route path="/notes" element={<NotePage />} />
            <Route path="/modules" element={<ModulePage />} />
            <Route path="/years" element={<YearPage />} />
          </Routes>
        </div>
      </BrowserRouter>
    </>
  );
}
