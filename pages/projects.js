// pages/projects.js
import Layout from "../components/Layout";
import ProjectCard from "../components/ProjectCard";

const projectList = [
  {
    title: "Portfolio Website",
    description: "My personal portfolio built with Next.js",
    imageUrl: "/profile.jpg",
  },
  {
    title: "Todo App",
    description: "A task management app built with React and Redux",
    imageUrl: "/projects/todo-app.jpg",
  },
  {
    title: "Movie Explorer",
    description: "A movie app that fetches data from an API",
    imageUrl: "/projects/movie-app.jpeg",
  },
];

export default function Projects() {
  return (
    <Layout>
      <section
        style={{ maxWidth: "1000px", margin: "50px auto", padding: "0 20px" }}
      >
        <h1>My Projects</h1>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "20px",
            marginTop: "20px",
          }}
        >
          {projectList.map((project, index) => (
            <ProjectCard key={index} {...project} />
          ))}
        </div>
      </section>
    </Layout>
  );
}
