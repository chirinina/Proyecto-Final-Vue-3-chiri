<p align="center">
  <img src="https://img.shields.io/badge/Vue.js-35495E?style=for-the-badge&logo=vue.js&logoColor=4FC08D" alt="Vue 3"/>
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS"/>
  <img src="https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E" alt="Vite"/>
  <img src="https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white" alt="Node.js"/>
</p>

<h1 align="center">GastroPensión — Sistema de Reservas</h1>

---

## Detalles del Desarrollo
- **Estudiante:** Efrain Chiri Nina
- **Número:** 71014010

---

## Acerca del Proyecto

GastroPensión es una aplicación web responsiva construida para facilitar la logística y gestión diaria de menús en un comedor. Permite al usuario administrador registrar categorías, platos y moderar reservas; mientras que el usuario habitual puede explorar el catálogo, buscar platos mediante el buscador interconectado y usar filtros de tipo de producto.

## Requisitos Técnicos Implementados

El desarrollo cumple cabalmente con las directrices estructuradas para el proyecto:

- **Múltiples Entidades:** Uso de tablas relacionadas.
- **Relaciones:** Relación funcional de Uno a Muchos (Ejemplo: Categorías y Menús).
- **CRUD Operativo:** Creación, Lectura, Actualización y Eliminación de datos para cada área del sistema.
- **Filtros Funcionales:** El sistema permite filtrar listas extensas de manera reactiva.
- **Buscador de Registros:** Búsqueda en tiempo real integrada.
- **Rutas Dinámicas:** Incorporación de vistas detalladas a partir del id asíncrono (ej. detalle del elemento).
- **Variables de Entorno:** Archivos de configuración `.env` implementados.
- **Consumo API (Axios):** Peticiones asíncronas estructuradas.
- **JSON Server Auth:** Para un flujo de servicios backend con simulación JWT de forma limpia y transparente.
- **Protección de Rutas:** Navigation Guards para limitar el ingreso a la plataforma según la autenticación.
- **Autenticación (Login/Registro):** Funcionalidad completa y real para validar y mantener activa la sesión.
- **UI/UX y Responsividad:** Código limpio de estilos y adaptabilidad nativa a dispositivos móviles.

---

## Puesta en Marcha (Guía de Uso)

El proyecto requiere ejecutar de manera paralela sus dos entornos (Backend simulado y el cliente Frontend).

### 1. Iniciar el Backend

Abre una terminal y dirígete al directorio interno:

```bash
cd backend
npm install
npm run dev
```

El servidor local se pondrá a la escucha por defecto en el puerto 5000.

### 2. Iniciar el Frontend

Abre una nueva pestaña en tu terminal e ingresa a la otra sección:

```bash
cd frontend
npm install
npm run dev
```

El aplicativo de interfaz gráfica estará listo y la URL de acceso local se pintará en consola.

Migra la base de datos 
```bash
npx sequelize-cli db:migrate
```

### 3. Credenciales de Ingreso
Para revisar las áreas privadas, visualizar el CRUD administrativo y confirmar la protección del sistema, ingresa a la ventana de Login y utiliza las siguientes credenciales de acceso total:

- **Correo:** admin@pension.com
- **Contraseña:** Password123!
