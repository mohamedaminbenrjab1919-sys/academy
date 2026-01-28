import { Link } from "react-router-dom";
import "./Home.css"; // Si vous voulez des styles séparés

const Home = () => {
  return (
    <div className="home-container">
      {/* Section Hero */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">SAFOUA ACADEMY</h1>
          <p className="hero-subtitle">
            Maîtrisez le Coran et l'Arabe avec un apprentissage intelligent
          </p>
          <p className="hero-description">
            Cours structurés, parcours personnalisé, aide vocale IA et communauté bienveillante.
          </p>
          <div className="hero-buttons">
            <Link to="/courses" className="hero-button primary">
              Commencer
            </Link>
            <Link to="/courses" className="hero-button secondary">
              Voir les cours
            </Link>
          </div>
        </div>
      </section>

    

      {/* Section Avantages */}
      <section className="features-section">
        <h2 className="section-title">Nos Avantages Uniques</h2>
        
        <div className="features-grid">
          <div className="feature-card">
            <h3 className="feature-title">Aide Vocale IA</h3>
            <p className="feature-text">
              Évaluation instantanée de votre Tajwid et de votre prononciation arabe.
            </p>
          </div>
          
          <div className="feature-card">
            <h3 className="feature-title">Parcours Personnalisé</h3>
            <p className="feature-text">
              L'IA adapte le contenu et le rythme en fonction de vos progrès et lacunes.
            </p>
          </div>
          
          <div className="feature-card">
            <h3 className="feature-title">Environnement Sécurisé</h3>
            <p className="feature-text">
              Connectez-vous avec des enseignants qualifiés dans un espace d'apprentissage protégé.
            </p>
          </div>
        </div>
      </section>

      {/* Section Cours Populaires */}
      <section className="courses-section">
        <h2 className="section-title">Nos Cours Populaires</h2>
        
        <div className="courses-grid">
          <div className="course-card">
            <span className="course-level expert">Expert</span>
            <h3 className="course-title">Tajwid Avancé</h3>
            <p className="course-description">
              Apprenez les règles complexes du Tajwid pour une récitation parfaite.
            </p>
            <Link to="/course/tajwid" className="course-button">
              Voir le cours
            </Link>
          </div>
          
          <div className="course-card">
            <span className="course-level beginner">Débutant</span>
            <h3 className="course-title">Arabe Classique</h3>
            <p className="course-description">
              Apprenez les règles complexes du Tajwid pour une récitation parfaite.
            </p>
            <Link to="/course/arabe" className="course-button">
              Voir le cours
            </Link>
          </div>
          
          <div className="course-card">
            <span className="course-level intermediate">Intermédiaire</span>
            <h3 className="course-title">Fiqh et Usul</h3>
            <p className="course-description">
              Apprenez les règles complexes du Tajwid pour une récitation parfaite.
            </p>
            <Link to="/course/fiqh" className="course-button">
              Voir le cours
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;