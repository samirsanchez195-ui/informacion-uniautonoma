# Business Intelligence Center
Aplicación inicial para cargar Excel y CSV, revisar calidad de datos y calcular indicadores básicos de marketing.

## Stack
- Next.js 14, React y TypeScript
- SheetJS (xlsx) para lectura local de archivos
- CSS responsive

## Ejecutar
~~~bash
npm install
npm run dev
~~~
Abrir http://localhost:3000.

## Publicar en Vercel
1. Importar el repositorio desde https://vercel.com/new.
2. Seleccionar Next.js.
3. Mantener el comando de compilación npm run build.
4. Desplegar. Los commits posteriores en la rama principal pueden activar despliegues automáticos si la integración está habilitada.

## Funciones iniciales
- Carga local de XLSX, XLS y CSV (primera hoja).
- Detección heurística de columnas comunes en español e inglés.
- Cálculo de CTR, CPC, CPL y ROAS cuando existen las columnas necesarias.
- Completitud de datos, alertas descriptivas y vista previa.

## Limitaciones
La detección de columnas es heurística. ROAS requiere ingresos y gasto; ROI requiere costos completos. No incluye todavía persistencia, autenticación, conectores API, predicción ni IA generativa. Los archivos se procesan en el navegador y no se guardan en servidor.

No cargar información personal o confidencial hasta implementar autenticación, controles de acceso, retención y revisión de seguridad.
