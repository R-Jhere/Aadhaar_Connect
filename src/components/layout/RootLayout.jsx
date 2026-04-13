import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import styles from './RootLayout.module.css';

/**
 * Root layout wrapping all pages.
 * Renders Navbar → page content → Footer.
 */
const RootLayout = () => (
  <div className={styles.wrapper}>
    <Navbar />
    <main className={styles.main}>
      <Outlet />
    </main>
    <Footer />
  </div>
);

export default RootLayout;
