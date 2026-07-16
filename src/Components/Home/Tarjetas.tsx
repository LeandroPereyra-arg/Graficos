import { auriculares } from '../../db/arrays'

function Tarjetas() {
    return (
        <>
            <section className="tarjetas-seccion">
                <div className="tarjetas-contenedor">
                    {auriculares.map((producto) => (
                        <div className="tarjeta" key={producto.codigo}>
                            <div className="tarjeta-imagen">
                                <img src={producto.imagen1} alt={producto.nombre} />
                            </div>
                            <div className="tarjeta-info">
                                <h3 className="tarjeta-nombre">{producto.nombre}</h3>
                                <p className="tarjeta-descripcion">{producto.descripcion}</p>
                                <div className="tarjeta-footer">
                                    <span className="tarjeta-precio">${producto.precio.toLocaleString('es-AR')}</span>
                                    <button className="tarjeta-boton">Agregar</button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </>
    )
}

export default Tarjetas