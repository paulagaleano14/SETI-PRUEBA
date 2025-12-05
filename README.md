# 🧬 Detector de Mutantes | Angular + Node

Prueba técnica: detectar si un humano es mutante basado en una matriz NxN de ADN.

---

## 🚀 Descripción del Proyecto

Se debe determinar si un humano es mutante encontrando **más de una secuencia de cuatro letras iguales** (A, T, C, G) en cualquier dirección:

- Horizontal →
- Vertical ↓
- Diagonal ↘
- Diagonal invertida ↗

Una pantalla recibe el ADN y ejecuta la validación usando Node en el backend.

---

## 🧠 Algoritmo Implementado (Optimizado)

Se implementó un escaneo eficiente en 4 direcciones, validando solo posiciones necesarias para evitar iteraciones redundantes.

Complejidad: **O(N²)**.

---

## 🖥️ Tecnologías

- Angular 17
- Node / Express
- RxJS
- CSS personalizado (modo oscuro)

---

## 📌 Funcionalidades

- ✔ Validación visual del ADN
- ✔ Validación NxN
- ✔ Verificación solo A/T/C/G
- ✔ Botón para cargar un ADN de ejemplo
- ✔ Animación mientras analiza
- ✔ Resultado visual con colores
- ✔ Implementación isMutant local
- ✔ API REST para validar contra backend

---

## ▶️ Ejecutar el proyecto

### 1. Instalar dependencias

```bash
npm install
```

### 2. Levantar Front 
```bash
cd frontend
ng serve
```

### 2. Levantar Back 
```bash
cd backend
npm start
```



