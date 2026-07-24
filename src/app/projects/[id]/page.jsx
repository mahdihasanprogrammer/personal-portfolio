import { notFound } from "next/navigation";
import { projects } from "@/data";
import ProjectDetailsComponent from "@/components/shared/ProjectDetailsComponent";

const ProjectDetailsPage = async ({ params }) => {

    const {id} =await params;
  const project = projects.find(
    (item) => item.id === id
  );

  if (!project) {
    notFound();
  }

  return (
    <ProjectDetailsComponent
      project={project}
    />
  );

};

export default ProjectDetailsPage;