import { Link } from "react-router-dom";
import ProgressRing from "../ProgressRing/ProgressRing";
import "./Header.css";

function Header({ completedCount, totalCount }) {
  return (
    <header className="header">
      <div className="header__inner">
        <Link to="/" className="header__brand">
          <span className="header__title">TaskFlow Dashboard</span>
        </Link>
        

        <div className="header__stats">
          <div className="header__stats-text">
            <span className="header__stats-label">Completed</span>
            <span className="header__stats-value">
              {completedCount} of {totalCount}
            </span>
          </div>
          <ProgressRing completed={completedCount} total={totalCount} />
        </div>
      </div>
    </header>
  );
}

export default Header;
