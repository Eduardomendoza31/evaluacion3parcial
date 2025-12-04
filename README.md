Descripción breve del proyecto

El sistema permite:

Registrar una visita ingresando el nombre del visitante y el motivo de la visita.

Guardar los datos en una base de datos MongoDB.

Visualizar todas las visitas registradas desde una vista en Angular.

-------------------------------------
## Cómo ejecutar el Backend (Express + MongoDB)

1. Ingresar a la carpeta del backend:
   cd backend

2. Instalar dependencias:
   npm install

3. Ejecutar el servidor:
   npm run dev

4. Puerto del backend:
   http://localhost:3000

### Endpoints implementados
- POST /visitas → Crear una nueva visita  
- GET /visitas → Obtener todas las visitas registradas


## Cómo ejecutar el Frontend (Angular)

1. Ingresar a la carpeta del frontend:
   cd frontend

2. Instalar dependencias:
   npm install

3. Ejecutar Angular:
   ng serve -o

4. Puerto del frontend:
   http://localhost:4200

### Rutas principales
- /registro → Registrar nueva visita  
- /visitas → Ver visitas registradas


## Tecnologías utilizadas
- Angular 20  
- Node.js  
- Express  
- MongoDB  
- Mongoose  


## Estado del proyecto
Proyecto funcional y completo según los requisitos
