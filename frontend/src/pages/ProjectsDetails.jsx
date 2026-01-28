import { useParams } from "react-router-dom";

const ProjectDetails = () => {
  const { id } = useParams();

  return (
    <section style={{ padding: "50px" }}>
      <h2>Project Details</h2>
      <p>Project ID: {id}</p>
      <p>Detailed description of the project...</p>
    </section>
  );
};

export default ProjectDetails;