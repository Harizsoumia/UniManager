import Hero from "../common/Hero";
import EntityCard from "../common/EntityCard";
import PageContainer from "../common/PageContainer";
import { Link } from "react-router-dom";

export default function HomeLayout() {
  const sections = [
    {
      id: "universities",
      title: "Universities",
      subtitle: "Manage universities",
      href: "/universities",
    },
    {
      id: "faculties",
      title: "Faculties",
      subtitle: "Manage faculties",
      href: "/faculties",
    },
    {
      id: "departments",
      title: "Departments",
      subtitle: "Manage departments",
      href: "/departments",
    },
  ];

  return (
    <PageContainer>
      <Hero
        title="University Manager Dashboard"
        subtitle="Choose a page to start"
      ></Hero>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {sections.map((s) => (
          <Link key={s.id} to={s.href}>
            <EntityCard
              title={s.title}
              subtitle={s.subtitle}
              actions={<span className="text-sm text-gray-600">Open</span>}
            />
          </Link>
        ))}
      </div>
    </PageContainer>
  );
}
