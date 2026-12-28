# Inventory Management System

## Overview

> This repository contains an Inventory Management System built using React for the frontend and Spring Boot for the backend.
>
>> The system allows an inventory manager to view, add, edit, and delete products. Each product has a title, price, and quantity.

### Products
![alt text](assets/ims01.png)

### View Product
![alt text](assets/ims03.png)

### Add Product
![alt text](assets/ims02.png)

### Update Product
![alt text](assets/ims04.png)

## Local configuration

The backend reads the following environment variables (defaults in parentheses):

- `SPRING_DATASOURCE_URL` (`jdbc:postgresql://localhost:5432/product`)
- `SPRING_DATASOURCE_USERNAME` (`postgres`)
- `SPRING_DATASOURCE_PASSWORD` (empty)
- `APP_CORS_ALLOWED_ORIGIN` (`http://localhost:3000`)

The frontend reads `REACT_APP_API_BASE_URL` from `frontend/.env`.
`docker compose up --build` starts PostgreSQL, the Spring Boot API and the React interface with matching settings.

## Tests

```powershell
cd backend
.\mvnw.cmd test

cd ..\frontend
npm test -- --watchAll=false
```

The backend tests use an isolated in-memory H2 database; the development PostgreSQL database is not modified.
