# 📦 BIT-BACK

CRUD de gestión de órdenes de trabajo desarrollado con Node.js y Express.

---

## 🧠 Descripción

Este proyecto fue desarrollado como práctica de implementación de un CRUD utilizando Express.js.  
Permite gestionar órdenes de trabajo relacionadas con fallas en maquinaria industrial.

El sistema implementa las siguientes operaciones:

- Crear órdenes de trabajo
- Consultar todas las órdenes
- Consultar una orden por ID
- Actualizar una orden
- Eliminar una orden

---

## 🏗 Arquitectura

Backend desarrollado con:

- Node.js
- Express
- Nodemon (modo desarrollo)

Estructura principal del proyecto:

```
bit-back/
│
├── routes/
│   └── ordenes.routes.js
│
├── app.js
├── package.json
└── README.md
```

---

## 🛠 Instalación

1. Clonar el repositorio:

```bash
git clone <url-del-repositorio>
```

2. Entrar a la carpeta del proyecto:

```bash
cd bit-back
```

3. Instalar dependencias:

```bash
npm install
```

---

## ▶️ Ejecutar el servidor

En modo desarrollo:

```bash
npm run dev
```

El servidor se ejecuta en:

http://localhost:3000

---

## 📬 Endpoints (Pruebas en Postman)

### 🔎 GET - Obtener todas las órdenes

```
GET http://localhost:3000/api/ordenes
```

---

### 🔍 GET - Obtener una orden por ID

```
GET http://localhost:3000/api/ordenes/:id
```

Ejemplo:

```
GET http://localhost:3000/api/ordenes/1
```

---

### ➕ POST - Crear una nueva orden

```
POST http://localhost:3000/api/ordenes
```

Body (JSON):

```json
{
  "maquina": "Selladora 02",
  "falla": "No calienta",
  "prioridad": "media",
  "estado": "abierta",
  "turno": "mañana",
  "reportadoPor": "Hector"
}
```

---

### ✏️ PUT - Actualizar una orden

```
PUT http://localhost:3000/api/ordenes/:id
```

Ejemplo:

```
PUT http://localhost:3000/api/ordenes/1
```

Body (JSON):

```json
{
  "estado": "cerrada",
  "prioridad": "alta"
}
```

---

### 🗑 DELETE - Eliminar una orden

```
DELETE http://localhost:3000/api/ordenes/:id
```

Ejemplo:

```
DELETE http://localhost:3000/api/ordenes/1
```

---

## ✅ Estado del proyecto

Proyecto funcional con implementación completa de los métodos:

- GET
- POST
- PUT
- DELETE

Probado correctamente en Postman.

Mario esteban linares montoya