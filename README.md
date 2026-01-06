# ⛏️ Planificador de Turnos Mineros

Aplicación web para la gestión y simulación automática de cronogramas de supervisores de perforación, cumpliendo con reglas estrictas de cobertura operativa (siempre 2 supervisores en campo).

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E)

## 🚀 Demo Desplegado

Puedes probar la aplicación en vivo aquí:  
🔗 **[Ver Demo en Vivo](https://benill0.github.io/mining-schedule/)**

---

## 📋 Características y Reglas del Algoritmo

El sistema implementa un **Algoritmo de Máquina de Estados con Previsión (Lookahead)** que garantiza:

- ✅ **Regla de Oro:** Siempre hay EXACTAMENTE 2 supervisores perforando.
- ✅ **Validación:** Nunca 3 perforando, nunca 1 solo.
- ✅ **S1 Inmutable:** El Supervisor 1 cumple su ciclo de forma estricta.
- ✅ **S2 y S3 Dinámicos:** Se ajustan automáticamente (extensión de turno o descanso) para cubrir huecos.
- ✅ **Visualización:** Tabla interactiva con estados codificados por colores (Dark Mode).

---

## 🧠 Supuestos y Decisiones Técnicas

Para resolver las casuísticas de la prueba, se tomaron las siguientes decisiones de diseño lógico:

1.  **Cálculo de Días de Descanso (M):**
    Se considera el día de **Bajada (B)** como parte del bloque de días libres, cumpliendo con la matemática de los ejemplos provistos (ej. 14x7 con descanso real de 5 días).

2.  **Prioridad de Cobertura vs. Balance:**
    Dado que el recurso es limitado (solo 3 supervisores), el algoritmo prioriza la **Continuidad Operativa** sobre la equidad de descansos.
    - _Consecuencia:_ S2 y S3 actúan como "buffers elásticos", extendiendo sus turnos de trabajo si es necesario para evitar que la planta se detenga (evitando el error de "Solo 1 perforando").

---

## 🛠️ Instalación y Uso Local

1.  **Clonar el repositorio**

    ```bash
    git clone [https://github.com/Benill0/mining-schedule.git](https://github.com/Benill0/mining-schedule.git)
    cd TU_REPO
    ```

2.  **Instalar dependencias**

    ```bash
    bun install
    ```

3.  **Correr el servidor de desarrollo**
    ```bash
    bun run dev
    ```

---

## 🧪 Tecnologías

- **React 19**: Librería de UI.
- **TypeScript**: Tipado estricto para lógica robusta.
- **Tailwind CSS**: Estilizado moderno y responsivo.
- **Vite**: Build tool de alto rendimiento.
- **React Icons**: Iconografía.
- **GitHub Pages**: Despliegue y hosting estático.
