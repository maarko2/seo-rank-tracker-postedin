## Rank Tracker (Postedin)
Pequeño dashboard SEO (Next.js + Tailwind) para ver posiciones de keywords y comparar dominios.

### Requisitos
Node 18+.

### Instalación
```bash
git clone <repo>
cd desafio-postedin
npm install
npm run dev
```
Abrir: http://localhost:3000
O ingresar a: 

### Rutas
`/` resumen + comparación dominios  
`/dashboard` detalles + selector de keywords  
`/graphs` métricas (clics, impresiones, CTR, posición)


### Scripts
`npm run dev` desarrollo  
`npm run build` build prod  
`npm start` servir build  
`npm run lint` lint

### Flujo de datos
Frontend -> `/api/data` (histórico sintético de 14 días generado local). Se grafican posiciones y métricas.

### Estructura mínima
`app/api/data` genera dataset  
`lib/fake.js` crea history  
`components/*` UI reutilizable

