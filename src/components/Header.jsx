import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Logo from "./header/Logo";
import MobileMenuButton from "./header/MobileMenuButton";
import NavLink from "./header/NavLink";
import AuthenticatedNav from "./header/AuthenticatedNav";
import UnauthenticatedNav from "./header/UnauthenticatedNav";
import AppointmentButton from "./header/AppointmentButton";

const Header = () => {
  const [menuActive, setMenuActive] = useState(false);
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const toggleMenu = () => {
    setMenuActive(!menuActive);
  };

  const handleLogout = (e) => {
    e.preventDefault();
    logout();
    navigate("/");
    setMenuActive(false);
  };

  const closeMobileMenu = () => {
    if (window.innerWidth <= 768) {
      setMenuActive(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 w-full bg-teal-600 flex items-center justify-between px-5 py-3 z-50 md:px-10 shadow-lg">
      <div className="nav-left">
        <Logo onMenuClose={() => setMenuActive(false)} />
      </div>

      <MobileMenuButton isActive={menuActive} onClick={toggleMenu} />

      {menuActive && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
          onClick={() => setMenuActive(false)}
        ></div>
      )}

      <ul
        className={`${
          menuActive ? "flex" : "hidden"
        } absolute top-16 right-0 bg-teal-600 w-full flex-col p-5 z-40 shadow-xl md:static md:flex md:flex-row md:items-center md:gap-6 md:w-auto md:p-0 md:bg-transparent md:shadow-none`}
      >
        <NavLink to="/" icon="🏠" onClick={closeMobileMenu}>
          Home
        </NavLink>

        {isAuthenticated ? (
          <AuthenticatedNav
            user={user}
            onLogout={handleLogout}
            onMenuClose={closeMobileMenu}
          />
        ) : (
          <UnauthenticatedNav onMenuClose={closeMobileMenu} />
        )}

        <AppointmentButton onClick={closeMobileMenu} />
      </ul>
    </header>
  );
};

export default Header;
