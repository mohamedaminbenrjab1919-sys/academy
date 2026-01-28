import { Link } from "react-router-dom";

const Projects = () => {
  const projects = [
    { id: 1, title: "Safoua Academy", desc: "E-learning Platform" },
    { id: 2, title: "Portfolio", desc: "Personal Website" }
  ];

  return (
    <section style={{ padding: "50px" }}>
      <h2>Projects</h2>
      {projects.map(p => (
        <div key={p.id} style={styles.card}>
          <h3>{p.title}</h3>
          <p>{p.desc}</p>
          <Link to={`/projects/${p.id}`}>View Details</Link>
        </div>
      ))}
    </section>
  );
};

const styles = {
  card: {
    background: "#fff",
    padding: "20px",
    marginTop: "20px",
    borderRadius: "10px",
    boxShadow: "0 5px 10px rgba(0,0,0,0.1)"
  }
};

export default Projects;