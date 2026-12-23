
import "./Header.css"

import { Link } from "react-router";

const Header = () => {
    return (
        <header>
            <nav className="navbar__container">
                <p className="navbar__logo">Desarrollador de Software</p>
                <ul className="navbar__menu">
                    <li><a href="#">Inicio</a></li>
                    <li><a href="#main">Sobre mí</a></li>
                    <li><a href="#proyects">Proyectos</a></li>
                    <li><a href="#skills">Skills</a></li>
                    <li><a href="#contact">Contacto</a></li>

                    <li><Link to="/login">Ingresar</Link></li>
                    <li><Link to="/register">Registar</Link></li>

                </ul>
            </nav>
        </header>
    )
}

export default Header

