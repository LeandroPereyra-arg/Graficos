import Logo from '../../static/Media/Logo/Logo.png'
import { Link } from 'react-router-dom'

function Header() {
    return (
        <>
            <header className="encabezado">
                <div className="encabezado-contenedor">
                    <div className="encabezado-logo">
                        <img src={Logo} alt="Logo" title='Logotipo' />
                    </div>
                    <nav className="encabezado-nav">
                        <Link to={'/'}>Inicio</Link>
                        <Link to={'/Graficos'}>Graficos</Link>

                        <a href="#">Nosotros</a>
                        <a href="#">Productos</a>
                        <a href="#">Contacto</a>
                    </nav>
                </div>
            </header>
        </>
    )
}

export default Header