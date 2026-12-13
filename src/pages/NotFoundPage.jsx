import React from "react";
import { Link } from "react-router-dom";
import './NotFoundPage.css';

const NotFoundPage = () => {
    return (
        <div className="not-found-page">

            <div className="not-found-content">

                <div className="not-found-illustration">
                    <div className="not-found-circle"></div>
                    <span className="not-found-number">404</span>
                    <div className="not-found-floating">?</div>
                </div>

                <span className="editor-eyebrow">ERROR DE NAVEGACIÓN</span>

                <h1>¡Ups! Esta página no existe.</h1>

                <p>
                    Parece que el contenido que estás buscando
                    no está disponible o ha sido movido.
                    No te preocupes, puedes volver y seguir creando.
                </p>

                <Link to="/" className="not-found-button">
                    <span>←</span>
                    Volver al inicio
                </Link>

                <span className="not-found-footer">
                    GIFSTUDIO · HERRAMIENTAS MULTIMEDIA
                </span>

            </div>

        </div>
    )
}

export default NotFoundPage
