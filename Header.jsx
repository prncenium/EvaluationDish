import React from 'react';
import { Link } from 'react-router-dom';


const Header = () => {
  return (
    <header className="app-header">
      <Link to="/" className="logo">
        <h1>Recipe Finder</h1>
      </Link>
    </header>
  );
};

export default Header;