import { useFetchProjects } from "./fetchProjects";

const Projects = () => {
  const { projects, loading } = useFetchProjects();
  console.log(projects);

  return (
    <section className="projects">
      <h2 className="title title-center">Projects</h2>
      <div className="projects-center">
        {projects.map((project) => {
          return (
            <article className="project" key={project.id}>
              <a href={project.url}>
                <img className="img" src={project.img} alt={project.title} />
                <h5>{project.title}</h5>
              </a>
            </article>
          );
        })}
      </div>
    </section>
  );
};
export default Projects;
