import { Link } from 'react-router-dom';
import { ROUTES } from '@/constants';

const Navbar = () => (
  <nav className="navbar">
    <Link to={ROUTES.HOME} className="navbar-brand">
      AadhaarConnect
    </Link>
    <div className="navbar-links">
      <Link to={ROUTES.AUTH.LOGIN}>Login</Link>
      <Link to={ROUTES.AUTH.REGISTER}>Register</Link>
    </div>
  </nav>
);

export default Navbar;
