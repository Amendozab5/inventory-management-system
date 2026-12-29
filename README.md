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

The backend requires these environment variables:

- `SPRING_DATASOURCE_URL`
- `SPRING_DATASOURCE_USERNAME`
- `SPRING_DATASOURCE_PASSWORD`

`APP_CORS_ALLOWED_ORIGIN` is optional and defaults to `http://localhost:3000`.
The frontend reads `REACT_APP_API_BASE_URL` from `frontend/.env`.

For Docker Compose, copy `.env.example` to `.env`, replace the example password and run `docker compose up --build`.
The root `.env` is ignored by Git. The compose file does not contain default credentials.

## Tests

```powershell
cd backend
.\mvnw.cmd test

cd ..\frontend
npm test -- --watchAll=false
```

The backend tests use an isolated in-memory H2 database; the development PostgreSQL database is not modified.
