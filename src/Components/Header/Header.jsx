import { useState, useEffect,} from "react";
import { Link } from "react-router-dom";
import styles from "./Header.module.css";
import logo from "../../assets/image/logo.png";
 
function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);


  // Track scroll to change navbar background
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`${styles.header} ${scrolled ? styles.headerScrolled : ""}`}
    >
      {/*left side*/}
      <div className={styles.headerLeft}>
        {/* Netflix Logo */}
        <img className={styles.headerLogo} src={logo} alt="Netflix" />

        {/* Navigation Links */}
        <div className={styles.headerLinks}>
          <Link to="/">Home</Link>
          <Link to="/">TV Shows</Link>
          <Link to="/">Movies</Link>
          <Link to="/">New & Popular</Link>
          <Link to="/">My List</Link>
          <Link to="/">Browse by Language</Link>
        </div>
      </div>

      {/*right side*/}
      <div className={styles.headerRight}>
        {/* Search */}
        <div className={styles.headerSearch}>
          <button
            onClick={() => setSearchOpen(!searchOpen)}
            className={styles.headerSearchButton}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </button>

          {searchOpen && (
            <input
              ref={searchInputRef}
              className={styles.headerSearchInput}
              type="text"
              placeholder="Movie title, TV show, genre..."
            />
          )}
        </div>

        {/* Bell notification */}
        <button className={styles.headerBell}>
          {/* Bell icon */}
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
            <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
          </svg>
          <span className={styles.headerBellBadge}>4</span>
        </button>

        {/* User avatar + dropdown */}
        <div className={styles.headerUser}>
          {/* Profile Button */}
          <button className={styles.headerProfileButton}>
            <div className={styles.headerAvatar}>
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
            </div>
            {/* Caret arrow */}
            <svg
              className={styles.headerCaret}
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </button>

          {/* Dropdown menu */}
          <div className={styles.headerDropdown}>
            <a href="#" className={styles.headerDropdownItem}>
              Account
            </a>
            <a href="#" className={styles.headerDropdownItem}>
              Help Center
            </a>
            <div className={styles.headerDropdownDivider} />
            <a href="#" className={styles.headerDropdownItem}>
              Sign out of Netflix
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Header;
