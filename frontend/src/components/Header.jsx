import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="bg-white shadow">
      <nav className="max-w-7xl mx-auto px-8 py-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-green-700">
          Safoua Academy
        </h1>

        <ul className="flex gap-8 text-gray-700">
          <li>
            <Link to="/courses" className="hover:text-green-600">
              Cours
            </Link>
          </li>
          <li>
            <Link to="/teachers" className="hover:text-green-600">
              Enseignants
            </Link>
          </li>
          <li>
            <Link to="/community" className="hover:text-green-600">
              Communauté
            </Link>
          </li>
        </ul>

        <Link
          to="/login"
          className="bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700 transition"
        >
          Commencer
        </Link>
      </nav>
    </header>
  );
}

export default Header;
