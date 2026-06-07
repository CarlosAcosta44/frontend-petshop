# 🐾 PetShop Inventory — Frontend (Next.js 14)

Interfaz de usuario profesional construida con **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS v4** y **Shadcn UI**. Conecta con el backend de Django REST Framework para gestionar el inventario, ventas y reportes de la tienda de mascotas.

---

## 📋 Tabla de Contenidos

- [Tecnologías Utilizadas](#tecnologías-utilizadas)
- [Arquitectura del Proyecto](#arquitectura-del-proyecto)
- [Requisitos Previos](#requisitos-previos)
- [Instalación y Configuración](#instalación-y-configuración)
- [Variables de Entorno](#variables-de-entorno)
- [Ejecutar el Proyecto](#ejecutar-el-proyecto)
- [Módulos del Sistema](#módulos-del-sistema)
- [Flujo de Git Flow](#flujo-de-git-flow)

---

## 🛠 Tecnologías Utilizadas

| Tecnología | Versión | Propósito |
|---|---|---|
| Next.js | 14.x (App Router) | Framework de React con SSR/SSG |
| TypeScript | 5.x | Tipado estático |
| Tailwind CSS | v4 | Estilos utilitarios |
| Shadcn UI | Latest | Componentes UI accesibles y personalizables |
| Zustand | 4.x | Manejo de estado global (Auth + Carrito) |
| Axios | 1.x | Cliente HTTP con interceptores JWT |
| Recharts | 2.x | Gráficas interactivas (Área y Barras) |
| React Hook Form | 7.x | Manejo de formularios |
| Zod | 3.x | Validación de esquemas de datos |
| react-hot-toast | 2.x | Notificaciones toast elegantes |

---

## 🏗 Arquitectura del Proyecto

```
frontend-petshop/
├── src/
│   ├── app/                        # Rutas de Next.js (App Router)
│   │   ├── (dashboard)/            # Grupo de rutas protegidas con Sidebar
│   │   │   ├── layout.tsx          # Layout con Sidebar + Navbar + Toaster
│   │   │   ├── page.tsx            # Página principal del Dashboard
│   │   │   ├── products/           # Módulo de Inventario
│   │   │   │   └── page.tsx
│   │   │   └── sales/              # Módulo de Ventas (POS)
│   │   │       ├── page.tsx        # Punto de Venta
│   │   │       └── history/        # Historial de Ventas
│   │   │           └── page.tsx
│   │   ├── login/                  # Página de autenticación (pública)
│   │   │   └── page.tsx
│   │   └── globals.css             # Estilos globales + animaciones custom
│   ├── components/                 # Componentes reutilizables
│   │   ├── ui/                     # Componentes base de Shadcn UI
│   │   ├── dashboard/              # Componentes del panel de control
│   │   │   ├── Sidebar.tsx         # Menú lateral de navegación
│   │   │   ├── Navbar.tsx          # Barra superior con perfil
│   │   │   ├── StatsCard.tsx       # Tarjetas de estadísticas con neón
│   │   │   └── Charts/             # Gráficas con Recharts
│   │   │       ├── SalesChart.tsx
│   │   │       └── TopProductsChart.tsx
│   │   ├── products/               # Componentes del módulo de inventario
│   │   │   ├── ProductTable.tsx    # Tabla con paginación y badges de stock
│   │   │   └── ProductDialog.tsx   # Modal de crear/editar producto
│   │   └── sales/                  # Componentes del módulo de ventas
│   │       ├── ProductSearch.tsx   # Buscador de productos para el POS
│   │       └── Cart.tsx            # Carrito de compras
│   ├── lib/
│   │   ├── api.ts                  # Instancia de Axios con interceptores JWT
│   │   └── utils.ts                # Utilidades (cn para Tailwind)
│   ├── services/                   # Capa de servicios (llamadas a la API)
│   │   ├── authService.ts
│   │   ├── productService.ts
│   │   ├── saleService.ts
│   │   └── reportService.ts
│   ├── store/                      # Estado global con Zustand
│   │   ├── useAuthStore.ts         # Sesión del usuario y JWT
│   │   └── useCartStore.ts         # Estado del carrito de compras
│   ├── types/
│   │   └── index.ts                # Interfaces TypeScript del dominio
│   └── middleware.ts               # Middleware de Next.js (protección de rutas)
├── .env.local.example              # Plantilla de variables de entorno
├── components.json                 # Configuración de Shadcn UI
├── package.json
└── tsconfig.json
```

---

## ✅ Requisitos Previos

Antes de instalar, asegúrate de tener:

- [ ] **Node.js 18 o superior** → [Descargar](https://nodejs.org/)
- [ ] **npm** (incluido con Node.js)
- [ ] **Git**
- [ ] El **backend de Django** corriendo en `http://localhost:8000`

Puedes verificar tus versiones con:
```bash
node --version
npm --version
```

---

## ⚙️ Instalación y Configuración

### 1. Clonar el repositorio

```bash
git clone https://github.com/CarlosAcosta44/frontend-petshop.git
cd frontend-petshop
```

### 2. Instalar las dependencias

```bash
npm install
```

> ⏳ Este proceso puede tardar entre 1 y 3 minutos dependiendo de tu conexión a internet.

### 3. Configurar las variables de entorno

```bash
# En Windows (PowerShell o CMD)
copy .env.local.example .env.local

# En macOS / Linux
cp .env.local.example .env.local
```

Abre el archivo `.env.local` y asegúrate de que el valor apunte a tu backend:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api
NEXT_PUBLIC_APP_NAME=PetShop Inventory
```

> ⚠️ Si cambiaste el puerto del backend de Django, actualiza esta URL.

---

## 🔐 Variables de Entorno

| Variable | Valor por defecto | Descripción |
|---|---|---|
| `NEXT_PUBLIC_API_URL` | `http://localhost:8000/api` | URL base de la API del backend |
| `NEXT_PUBLIC_APP_NAME` | `PetShop Inventory` | Nombre de la aplicación |

---

## 🚀 Ejecutar el Proyecto

### Modo Desarrollo (recomendado para pruebas)

```bash
npm run dev
```

La aplicación estará disponible en: **http://localhost:3000**

> 💡 En modo desarrollo, los cambios en el código se reflejan automáticamente en el navegador sin necesidad de reiniciar.

### Modo Producción

```bash
# Compilar el proyecto
npm run build

# Iniciar el servidor de producción
npm start
```

---

## 📦 Módulos del Sistema

### 🔑 Autenticación (`/login`)
- Formulario con validación mediante Zod y React Hook Form.
- Diseño premium con efecto **Glassmorphism** y animaciones de fondo.
- Conexión con el endpoint JWT del backend.
- Token almacenado en estado global (Zustand + `localStorage`).
- Redirección automática si ya existe sesión activa.

### 📊 Dashboard (`/`)
- **4 Tarjetas de Estadísticas** con iconos estilo neón (Ingresos, Productos, Ventas, Clientes).
- **Gráfica de Área** con líneas suaves para los ingresos mensuales (Recharts).
- **Gráfica de Barras Horizontal** para los productos más vendidos.

### 📦 Inventario (`/products`)
- Tabla de productos con paginación (8 items por página).
- Indicadores visuales de stock:
  - 🟢 Verde: Stock normal.
  - 🔴 Rojo + ⚠️: Stock por debajo del mínimo configurado.
- Modal para **Crear** o **Editar** productos con formulario validado.
- Categoría opcional al crear un producto.
- Menú desplegable por fila para editar o eliminar.

### 🛒 Punto de Venta (`/sales`)
- Vista de 2 columnas: Catálogo (izquierda) + Carrito (derecha).
- **Búsqueda en tiempo real** de productos por nombre.
- Solo muestra productos con stock disponible.
- Controles `−` / `+` para ajustar cantidades en el carrito.
- Cálculo automático de subtotales y total.
- Botón "Confirmar Venta" que registra la venta en el backend y actualiza el stock.
- Carrito persistido en `localStorage` (sobrevive a recargas de página).

### 📜 Historial de Ventas (`/sales/history`)
- Resumen con Total de Ventas, Ingresos Totales y Venta Promedio.
- Tabla paginada de todas las ventas registradas.
- Filas expandibles al hacer clic para ver el detalle completo de los productos vendidos.

---

## 🌿 Flujo de Git Flow

Este proyecto sigue la metodología **Git Flow** con commits semánticos.

### Ramas principales
- `main` → Código en producción estable.
- `develop` → Rama de integración. Todas las features se fusionan aquí.

### Historial de Feature Branches

| Rama | Descripción |
|---|---|
| `feature/init-frontend` | Configuración base, Axios, tipos, servicios y Zustand Auth |
| `feature/auth-pages` | Página de Login premium + Middleware de rutas |
| `feature/dashboard-ui` | Layout, Sidebar, Navbar, gráficas con Recharts |
| `feature/products-ui` | Tabla de inventario, paginación y modal de productos |
| `feature/sales-pos` | Punto de Venta, Carrito Zustand e Historial de ventas |

### Tipos de commits semánticos

| Prefijo | Uso |
|---|---|
| `feat:` | Nueva funcionalidad |
| `fix:` | Corrección de errores |
| `chore:` | Configuración, dependencias |
| `refactor:` | Refactorización sin cambios de funcionalidad |
| `docs:` | Cambios en documentación |
| `ui:` | Cambios visuales o de estilos |

### Flujo de trabajo

```bash
# 1. Siempre partir desde develop actualizado
git checkout develop
git pull origin develop

# 2. Crear la rama de tu funcionalidad
git checkout -b feature/mi-funcionalidad

# 3. Hacer tus cambios y commits semánticos
git add .
git commit -m "feat(modulo): descripcion del cambio"

# 4. Subir la rama a GitHub
git push -u origin feature/mi-funcionalidad

# 5. Ir a GitHub → crear Pull Request hacia develop
# 6. Revisar el PR y hacer Merge
```
