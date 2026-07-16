import React from 'react'

function Footer() {
    return (
        <>
            <footer className="pie-pagina">
                <div className="pie-contenedor">
                    <div className="pie-columna pie-marca">
                        <h3 className="pie-titulo-marca">TecnoAir</h3>
                        <p className="pie-descripcion">
                            Auriculares de alta calidad para una experiencia de sonido inigualable.
                        </p>
                    </div>

                    <div className="pie-columna">
                        <h4 className="pie-titulo">Enlaces</h4>
                        <ul className="pie-lista">
                            <li><a href="#">Inicio</a></li>
                            <li><a href="#">Nosotros</a></li>
                            <li><a href="#">Servicios</a></li>
                            <li><a href="#">Contacto</a></li>
                        </ul>
                    </div>

                    <div className="pie-columna">
                        <h4 className="pie-titulo">Ayuda</h4>
                        <ul className="pie-lista">
                            <li><a href="#">Preguntas frecuentes</a></li>
                            <li><a href="#">Envíos</a></li>
                            <li><a href="#">Devoluciones</a></li>
                            <li><a href="#">Garantía</a></li>
                        </ul>
                    </div>

                    <div className="pie-columna">
                        <h4 className="pie-titulo">Síguenos</h4>
                        <div className="pie-redes">
                            <a href="#" aria-label="Facebook">FB</a>
                            <a href="#" aria-label="Instagram">IG</a>
                            <a href="#" aria-label="Twitter">TW</a>
                        </div>
                    </div>
                </div>

                <div className="pie-inferior">
                    <p>&copy; 2026 TecnoAir. Todos los derechos reservados.</p>
                </div>
            </footer>
        </>
    )
}

export default Footer