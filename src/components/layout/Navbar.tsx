import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { ShoppingBag, Plus, LayoutDashboard, LogIn, UserPlus, LogOut } from 'lucide-react';
import styles from './Navbar.module.css';

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = (): void => {
    logout();
    navigate('/');
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles.inner}>
        <Link to="/" className={styles.brand}>
          <ShoppingBag size={22} />
          <span>DigitalMarket</span>
        </Link>

        <div className={styles.actions}>
          <Link to="/" className={styles.navLink}>
            Browse
          </Link>

          {isAuthenticated ? (
            <>
              <Link to="/create" className={styles.navLink}>
                <Plus size={16} />
                <span>New Listing</span>
              </Link>
              <Link to="/my-listings" className={styles.navLink}>
                <LayoutDashboard size={16} />
                <span>My Listings</span>
              </Link>
              <span className={styles.userEmail}>{user?.name}</span>
              <button onClick={handleLogout} className={styles.navBtn}>
                <LogOut size={16} />
                <span>Logout</span>
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className={styles.navLink}>
                <LogIn size={16} />
                <span>Login</span>
              </Link>
              <Link to="/register" className={styles.navBtnPrimary}>
                <UserPlus size={16} />
                <span>Register</span>
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
