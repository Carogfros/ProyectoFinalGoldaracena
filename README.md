# Calculadora Nutricional

Proyecto final de JavaScript que simula un sistema de cálculo de calorías y macronutrientes en base a datos del usuario.

---

## Funcionalidades

- Ingreso de datos del usuario (nombre, edad, peso, altura, sexo)
- Selección de nivel de actividad y objetivo (desde JSON)
- Cálculo de calorías basado en fórmula TMB
- Distribución de macronutrientes (proteínas, grasas, carbohidratos)
- Visualización de resultados con gráficos (Chart.js)
- Persistencia de datos con localStorage
- Historial de cálculos anteriores
- Precarga automática del último usuario ingresado
- Alertas visuales con SweetAlert2

---

## Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript (ES6)
- Chart.js
- SweetAlert2
- JSON + Fetch API

---

## Lógica del proyecto

El sistema simula un flujo completo:

1. El usuario ingresa sus datos
2. Se calcula el gasto calórico base (TMB)
3. Se ajusta según objetivo (déficit, mantenimiento o superávit)
4. Se calculan macronutrientes
5. Se muestran resultados y gráfico
6. Se guarda en historial

---

## Estructura del proyecto
index.html
/css
style.css
/js
app.js
clases.js
api.js
/data
actividad.json
objetivos.json
README.md

---

## Funcionalidades futuras

- Versión responsive mejorada para mobile
- Sistema de múltiples usuarios
- Seguimiento de progreso (gráficos históricos)
- Recomendación de comidas según macros
- Login básico con autenticación
- Integración con API externa de alimentos
- Más fórmulas de cálculo nutricional
- Modo oscuro

## Estado actual
En construcción