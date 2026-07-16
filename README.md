# TecnoAir

## Descripción

TecnoAir es una aplicación web desarrollada con React, TypeScript y Vite que simula una tienda online de auriculares. La aplicación muestra un catálogo de productos mediante un arreglo de objetos, permitiendo una estructura organizada y escalable para futuros desarrollos.

Actualmente el proyecto cuenta con:

- Header
- Footer
- Tarjetas de productos
- Base de datos simulada mediante un array de objetos
- Organización modular de componentes
- Manejo de imágenes locales

---

# Tecnologías utilizadas

- React
- TypeScript
- Vite
- CSS
- JavaScript

---

# Estructura del proyecto

```
src
│
├── assets
│
├── Components
│   ├── Home
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── Tarjetas.tsx
│   │   └── Layouts.tsx
│
├── db
│   └── arrays.ts
│
├── static
│   ├── css
│   │   └── style.css
│   │
│   └── Media
│       ├── Productos
│       ├── Logo
│       └── Intermedio
│
├── App.tsx
├── main.tsx
└── index.css
```

---

# Modelo de datos

Cada producto posee la siguiente estructura:

```ts
export interface Auricular{

    codigo:number;
    nombre:string;
    precio:number;
    descripcion:string;
    imagen1:string;

}
```

Los productos son almacenados en un arreglo de objetos ubicado en:

```
src/db/arrays.ts
```

---

# Instalación

Clonar el repositorio

```bash
git clone URL_DEL_REPOSITORIO
```

Ingresar al proyecto

```bash
cd Proyecto2
```

Instalar dependencias

```bash
npm install
```

---

# Ejecutar el proyecto

Modo desarrollo

```bash
npm run dev
```

La aplicación se ejecutará por defecto en

```
http://localhost:5173
```

---

# Compilar para producción

```bash
npm run build
```

---

# Vista principal

La aplicación está compuesta por tres secciones principales:

- Header
- Catálogo de auriculares
- Footer

El catálogo obtiene la información desde un arreglo de objetos, facilitando posteriormente la integración con una base de datos como Firebase, SQL Server o MySQL.

---

# Características

- React Functional Components.
- TypeScript.
- Componentes reutilizables.
- Organización modular.
- Manejo de imágenes locales.
- Datos tipados mediante interfaces.
- Código preparado para consumir una API REST en el futuro.

---

# Próximas mejoras

- Integración con Firebase.
- Integración con SQL Server.
- API desarrollada con Node.js.
- Carrito de compras.
- Sistema de usuarios.
- Login.
- Registro.
- Buscador de productos.
- Filtro por precio.
- Filtro por categoría.
- Panel de administración.

---

# Autor

Proyecto desarrollado por

**Pura y exclusivamente por el tecnico en programacion Leandro Enrique Pereyra que trabaja en grido**

Aplicación desarrollada con fines educativos utilizando React, TypeScript y Vite."# Graficos" 
