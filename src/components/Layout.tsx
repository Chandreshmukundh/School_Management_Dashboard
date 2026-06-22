import { useState } from "react";
import { NavLink } from "react-router-dom";

interface Props {
  children: React.ReactNode;
}

function Layout({ children }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <div className="app">
      <aside className={`sidebar${open ? " open" : ""}`}>
        <nav>
          <NavLink to="/" end onClick={() => setOpen(false)}>
            Dashboard
          </NavLink>
          <NavLink to="/students" onClick={() => setOpen(false)}>
            Students
          </NavLink>
          <NavLink to="/teachers" onClick={() => setOpen(false)}>
            Teachers
          </NavLink>
        </nav>
      </aside>

      {open && (
        <button
          className="overlay"
          onClick={() => setOpen(false)}
          aria-label="close menu"
        />
      )}

      <div className="main-area">
        <button
          className="menu-button"
          onClick={() => setOpen(!open)}
          aria-label="open menu"
        >
          ☰
        </button>
        <main>{children}</main>
      </div>
    </div>
  );
}

export default Layout;
