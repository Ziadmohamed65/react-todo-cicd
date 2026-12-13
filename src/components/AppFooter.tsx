import { useLocation, NavLink } from "react-router-dom";

export default function AppFooter() {
  const location = useLocation();

  return (
    <footer className="mt-6 pb-6 text-center sm:mt-7 md:mt-8">
      {location.pathname === "/" && (
        <NavLink
          to="/about"
          className="ui-footer-link inline-flex text-sm font-medium tracking-[0.16em] uppercase"
          data-testid="footer-about-link"
        >
          About
        </NavLink>
      )}
    </footer>
  );
}
