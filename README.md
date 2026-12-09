# lit-js-e2e
Ejemplos básicos de pruebas E2E

#### Ejecutar todas las pruebas:
pnpm test:e2e

#### Ejecutar una sola prueba:
pnpm exec cucumber-js features/contador.feature

#### Ver en el navegador:
HEADED=1 pnpm test:e2e

#### Ver la app:
pnpm dev