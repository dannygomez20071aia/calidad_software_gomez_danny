# Calidad de Software

Este repositorio tiene como objetivo documentar y ejemplificar conceptos básicos de calidad de software, con especial atención en la validación de aplicaciones mediante pruebas automatizadas.

## ¿Qué es la calidad de software?

La calidad de software se refiere a qué tan bien un sistema cumple con los requisitos funcionales y no funcionales esperados por el usuario y la organización. Un software de calidad debe ser:

- Funcional
- Confiable
- Mantenible
- Escalable
- Segura
- Fácil de probar y evolucionar

## Principios básicos

### 1. Requisitos claros
Los requisitos deben ser bien definidos, entendibles y verificables. Si no se entienden claramente, es difícil construir un producto de calidad.

### 2. Mantenibilidad
El código debe ser legible, organizado y fácil de modificar sin romper otras partes del sistema.

### 3. Robustez
La aplicación debe manejar errores, entradas inesperadas y situaciones adversas sin fallar de forma crítica.

### 4. Pruebas automatizadas
Las pruebas ayudan a confirmar que el software funciona como se espera y a detectar errores antes de que lleguen al usuario final.

### 5. Mejora continua
La calidad no se logra solo al final del proyecto; debe cuidarse durante todo el ciclo de desarrollo.

## Tipos de pruebas

### Pruebas unitarias
Las pruebas unitarias verifican el comportamiento de unidades pequeñas del sistema, como funciones, métodos o clases, de forma aislada.

Objetivos principales:
- Validar la lógica de negocio en fragmentos pequeños.
- Detectar errores tempranamente.
- Facilitar la depuración.

Ejemplo de una prueba unitaria:
- Verificar que una función de suma retorne el resultado esperado.
- Comprobar que una validación de email rechace entradas inválidas.

Ventajas:
- Son rápidas de ejecutar.
- Aumentan la confianza en el código.
- Ayudan a refactorizar con seguridad.

### Pruebas de integración
Estas pruebas validan que distintos módulos o componentes del sistema funcionen correctamente juntos.

Por ejemplo:
- Una API que consulta una base de datos.
- Un servicio que se comunica con otro servicio externo.

### Pruebas end-to-end (E2E)
Las pruebas E2E validan el flujo completo de una aplicación desde la perspectiva del usuario. Se simula la interacción real con la interfaz o con el sistema completo.

Objetivos principales:
- Verificar que el usuario puede completar tareas reales.
- Comprobar flujos completos como login, compra, registro o navegación.
- Detectar problemas de integración entre frontend, backend y servicios externos.

Ejemplo de prueba E2E:
- Abrir la aplicación.
- Iniciar sesión.
- Agregar un producto al carrito.
- Confirmar la compra.

Ventajas:
- Reproducen escenarios reales.
- Aumentan la confianza en la experiencia de usuario.
- Detectan fallas que pueden no verse en pruebas unitarias.

Desventajas:
- Son más lentas.
- Requieren más configuración.
- Pueden ser más frágiles si cambian los elementos de la interfaz.

## Relación entre pruebas unitarias y E2E

Ambas son importantes y complementarias:

- Las pruebas unitarias detectan fallos a nivel lógico y funcional de piezas pequeñas.
- Las pruebas E2E validan que todo el sistema funcione como un conjunto coherente.

En general, una buena estrategia de testing incluye distintos niveles:

1. Pruebas unitarias
2. Pruebas de integración
3. Pruebas E2E

## Buenas prácticas en calidad de software

- Escribir pruebas antes o junto con la implementación cuando sea posible.
- Mantener los tests simples y claros.
- Evitar pruebas frágiles o demasiado acopladas a detalles internos.
- Automatizar la ejecución de pruebas en cada cambio.
- Revisar métricas como cobertura de pruebas y tiempos de ejecución.

## Conclusión

La calidad de software se logra con una combinación de buenas prácticas, diseño adecuado, documentación y pruebas automatizadas. Las pruebas unitarias y E2E son herramientas clave para asegurar que el sistema sea confiable, funcional y útil para el usuario final.

## Referencias rápidas

- Calidad de software: conjunto de propiedades que hacen que un sistema sea útil, fiable y mantenible.
- Pruebas unitarias: validan piezas pequeñas de código.
- Pruebas E2E: validan flujos completos del sistema desde la perspectiva del usuario.
