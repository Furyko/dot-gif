import { useState } from 'react';
import { NavLink } from 'react-router-dom';

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => setMenuOpen(false);

    return (
        <header className="navbar">
            <nav className="navbar-container">

                <NavLink to="/" className="navbar-logo" onClick={closeMenu}>
                    <span className="logo-icon">
                        <i className="logo-symbol">G</i>
                    </span>
                    <span>Gif<span className="logo-accent">Studio</span></span>
                </NavLink>

                <button
                    className="mobile-menu-button"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Abrir menú"
                    aria-expanded={menuOpen}
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>

                <div className={`navbar-links ${menuOpen ? 'open' : ''}`}>
                    <NavLink
                        to="/"
                        end
                        className={({ isActive }) =>
                            isActive ? 'nav-link active' : 'nav-link'
                        }
                        onClick={closeMenu}
                    >
                        Inicio
                    </NavLink>

                    <a href="/#tools" className="nav-link" onClick={closeMenu}>
                        Herramientas
                    </a>

                    <NavLink
                        to="/frames-to-gif"
                        className={({ isActive }) =>
                            isActive ? 'nav-link active' : 'nav-link'
                        }
                        onClick={closeMenu}
                    >
                        Crear GIF
                    </NavLink>
                </div>

            </nav>
        </header>
    );
};

export default Navbar;
