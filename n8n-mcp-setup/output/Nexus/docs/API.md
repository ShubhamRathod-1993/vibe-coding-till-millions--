# Nexus API Documentation

## Base URL

```
http://localhost:3001/api
```

## Health Check

**GET** `/health`

Returns the health status of the API server.

**Response:**
```json
{
  "status": "healthy",
  "timestamp": "2023-11-15T12:00:00.000Z"
}
```

## Authentication

All API endpoints require authentication using JWT tokens.

**Headers:**
```
Authorization: Bearer <your-jwt-token>
```

## Error Responses

**400 Bad Request:**
```json
{
  "error": "Invalid request parameters"
}
```

**401 Unauthorized:**
```json
{
  "error": "Authentication required"
}
```

**404 Not Found:**
```json
{
  "error": "Resource not found"
}
```

**500 Internal Server Error:**
```json
{
  "error": "Internal Server Error"
}
```

## API Endpoints

### Users

**GET** `/users` - Get all users
**POST** `/users` - Create a new user
**GET** `/users/:id` - Get user by ID
**PUT** `/users/:id` - Update user
**DELETE** `/users/:id` - Delete user

### Products

**GET** `/products` - Get all products
**POST** `/products` - Create a new product
**GET** `/products/:id` - Get product by ID
**PUT** `/products/:id` - Update product
**DELETE** `/products/:id` - Delete product

## Rate Limiting

The API implements rate limiting to prevent abuse:
- 100 requests per minute per IP address
- 429 status code returned when limit exceeded

## CORS

The API supports CORS with the following configuration:
- Allowed origins: `http://localhost:3000`, `https://yourdomain.com`
- Allowed methods: `GET`, `POST`, `PUT`, `DELETE`, `OPTIONS`
- Allowed headers: `Content-Type`, `Authorization`