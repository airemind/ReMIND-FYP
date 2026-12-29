import { FiMenu } from 'react-icons/fi';
import '../styles/Topbar.css';

const Topbar = ({ toggleMobileSidebar = () => {} }) => {
  return (
    <div className="topbar">
      <div className="topbar-left">
        <div
          className="topbar-icon-wrapper mobile-menu-btn"
          onClick={toggleMobileSidebar}
          aria-label="Open menu"
        >
          <FiMenu className="topbar-icon" />
        </div>
      </div>
    </div>
  );
};

export default Topbar;
