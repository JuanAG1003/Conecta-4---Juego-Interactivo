# Conecta 4 - Juego Interactivo

Desarrollo del clásico juego de mesa Conecta 4, construido para dominar el ciclo de vida de los componentes y la manipulación avanzada del estado en React.

## Características Principales

* Lógica de juego completa con detección automática de victoria.
* Renderizado condicional dinámico para una experiencia de usuario fluida.
* Arquitectura modular utilizando Custom Hooks para separar la lógica de la interfaz.

## Tecnologías Utilizadas

* **React** (v18+ / Vite)
* **JavaScript** (ES6+)
* **Manejo de Estilos:** CSS Modules
* **Calidad de Código:** ESLint (Neostandard)

## 📦 Instalación y Configuración

1. Clona este repositorio:
```bash
git clone https://github.com/JuanAG1003/Conecta-4---Juego-Interactivo
```
2. Navega a la carpeta del proyecto:
```bash
cd Conecta-4---Juego-Interactivo
```
3. Instala las dependencias:
```bash
npm install
```
4. Inicia el servidor de desarrollo:
```bash
npm run dev
```

## Aprendizajes Clave y Desafíos
* Conceptos Practicados: Gestión profunda del estado con useState, efectos secundarios con useEffect y referencias del DOM con useRef. Implementación de Context API.

* Desafío Técnico Resuelto: El mayor reto fue diseñar el algoritmo para validar al ganador. Lo resolví aplicando manipulación avanzada de arreglos multidimensionales utilizando métodos de JavaScript como find, includes y every.

* Buenas Prácticas: Configuración de un linter estricto (Neostandard) para mantener un código limpio y legible a lo largo de todo el desarrollo.