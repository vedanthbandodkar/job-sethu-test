// src/components/Navbar/Navbar.tsx

import React from "react";
import styles from "./navbar.module.css";
//import styles from "@/app/globals.css"; // Assuming you have a CSS module for styling

const Navbar: React.FC = () => {
  return (
    <nav className={styles.navbar}>
      {/* Left Section: Logo and Navigation Links */}
      <div className={styles.navLeft}>
        <a href="#" className={styles.logo}>
          <span className={styles.icon}>💼</span>
          <span>Job Sethu</span>
        </a>
        <ul className={styles.navLinks}>
          <li>
            <a href="#">Home</a>
          </li>
          <li>
            <a href="#">Dashboard</a>
          </li>
          <li>
            <a href="#">Profile</a>
          </li>
        </ul>
      </div>

      {/* Right Section: Action Buttons and Profile */}
      <div className={styles.navRight}>
        <button className={styles.btnPrimary}>Post a Job</button>
        <button className={styles.btnIcon}>⚙️</button>
        <img
          src="https://i.pravatar.cc/150?u=a042581f4e29026704d"
          alt="User Avatar"
          className={styles.profileAvatar}
        />
      </div>
    </nav>
  );
};

export default Navbar;
