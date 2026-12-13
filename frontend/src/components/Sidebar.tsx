
import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="sidebar">
      <h2>
        FinSight<span> AI</span>
      </h2>

      <nav>
        <NavLink to="/" end>
          Dashboard
        </NavLink>

        <NavLink to="/transactions">
          Transactions
        </NavLink>

        <NavLink to="/analytics">
          Analytics
        </NavLink>

        <NavLink to="/assistant">
          AI Assistant
        </NavLink>
      </nav>

      <div className="sidebar-footer">
        <p>Settings</p>
        <p>Help & Support</p>
      </div>
    </aside>
  );
}

export default Sidebar;
