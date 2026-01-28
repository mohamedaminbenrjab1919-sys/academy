import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-logo">
          <h3>Safoua Academy</h3>
          <p>Maîtrisez le Coran et l'Arabe avec un apprentissage intelligent</p>
        </div>
        
        <div className="footer-links">
          <div className="footer-column">
            <h4>Cours</h4>
            <ul>
              <li><a href="/courses/tajwid">Tajwid</a></li>
              <li><a href="/courses/arabe">Arabe Classique</a></li>
              <li><a href="/courses/fiqh">Fiqh et Usul</a></li>
            </ul>
          </div>
          
          <div className="footer-column">
            <h4>Ressources</h4>
            <ul>
              <li><a href="/blog">Blog</a></li>
              <li><a href="/faq">FAQ</a></li>
              <li><a href="/support">Support</a></li>
            </ul>
          </div>
          
          <div className="footer-column">
            <h4>Contact</h4>
            <ul>
              <li>Email: contact@safoua-academy.com</li>
              <li>Tél: +216 XX XXX XXX</li>
            </ul>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>© 2026 Safoua Academy. Tous droits réservés.</p>
      </div>
    </footer>
  );
};

export default Footer;