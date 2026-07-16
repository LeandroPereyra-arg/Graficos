export interface Auricular {
  codigo: number;
  nombre: string;
  precio: number;
  descripcion: string;
  imagen1: string;
}

import img1 from '../static/Media/Productos/a.jpg'
import img2 from '../static/Media/Productos/b.png'
import img3 from '../static/Media/Productos/c.png'
import img4 from '../static/Media/Productos/d.png'
import img5 from '../static/Media/Productos/e.png'

export const auriculares: Auricular[] = [
  {
    codigo: 1,
    nombre: "TecnoAir Pulse X100",
    precio: 45999,
    descripcion: "Auriculares inalámbricos Bluetooth 5.3 con sonido envolvente y hasta 30 horas de autonomía.",
    imagen1: img1,
  },
  {
    codigo: 2,
    nombre: "TecnoAir Bass Pro",
    precio: 58999,
    descripcion: "Auriculares Over-Ear con graves potentes, almohadillas premium y micrófono integrado.",
    imagen1:img2,
  },
  {
    codigo: 3,
    nombre: "TecnoAir AirPods Mini",
    precio: 32999,
    descripcion: "Auriculares inalámbricos compactos con estuche de carga rápida y control táctil.",
    imagen1: img3,
  },
  {
    codigo: 4,
    nombre: "TecnoAir Gamer GX",
    precio: 72999,
    descripcion: "Auriculares gamer RGB con sonido 7.1, micrófono desmontable y conexión USB.",
    imagen1:img4,
  },
  {
    codigo: 5,
    nombre: "TecnoAir Studio Pro",
    precio: 94999,
    descripcion: "Auriculares profesionales para estudio con audio de alta fidelidad y cable desmontable.",
    imagen1: img5,
  },
];