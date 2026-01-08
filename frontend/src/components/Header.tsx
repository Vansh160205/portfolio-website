import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="border-b">
      <nav className="max-w-6xl mx-auto flex items-center justify-between p-4">
        <h1 className="text-xl font-semibold">Portfolio</h1>
        <div className="space-x-4">
          <Link to="/" className="hover:underline">Home</Link>
          <Link to="/contact" className="hover:underline">Contact</Link>
          <Link to="/enquiries" className="hover:underline">Enquiries</Link>
        </div>
      </nav>
    </header>
  );
};

export default Header;
