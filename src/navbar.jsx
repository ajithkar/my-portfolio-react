import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-white/90 backdrop-blur-md border-b z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">

        <Link
          to="/"
          className="font-bold text-xl"
        >
          ~/Ajithkar.
        </Link>

        <div className="flex items-center gap-8">

          <span className="hidden md:block bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
            ● Available for Remote Work
          </span>

          <ul className="flex gap-6 font-medium">
            <li>
              <Link to="/stack" className="hover:text-blue-600">
                Stack
              </Link>
            </li>

            <li>
              <Link to="/projects" className="hover:text-blue-600">
                Projects
              </Link>
            </li>

            <li>
              <Link to="/contact" className="hover:text-blue-600">
                Contact
              </Link>
            </li>
          </ul>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;