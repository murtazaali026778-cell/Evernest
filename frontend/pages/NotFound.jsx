
import { Link } from "react-router-dom";
import { ArrowLeft, Home } from "lucide-react";
import "./NotFound.css";

const NotFound = () => {
  return (
    <div className="notfound-page">

      <div className="notfound-content">

        <span className="notfound-label">
          EVERNEST — PAGE NOT FOUND
        </span>

        <h1 className="notfound-number">404</h1>

        <div className="notfound-divider"></div>

        <h2>Oops! Nothing here.</h2>

        <p>
          The page you're looking for may have been moved,
          removed, or never existed.
        </p>

        <Link to="/" className="notfound-btn">
          <Home size={18} />
          Back to Home
          <ArrowLeft size={17} className="notfound-arrow" />
        </Link>

        <span className="notfound-footer">
          MAKE YOURSELF AT HOME.
        </span>

      </div>

    </div>
  );
};

export default NotFound;

