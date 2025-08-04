# 🐾 Pet Shop E-commerce Backend

This is the backend of a pet shop e-commerce application built with Node.js, Express, and MongoDB. The project follows a layered architecture (Models, Services, Controllers, and Routes) to ensure scalability and maintainability.

The main features include product management, user authentication with JWT, a shopping cart system, and order processing.

## 🚀 Technologies Used

- **Node.js**: JavaScript runtime environment.
- **Express**: Web framework for Node.js, used to build the API.
- **MongoDB**: NoSQL database for storing application data.
- **Mongoose**: Object modeling tool for MongoDB.
- **Docker**: Used to containerize the application and database, ensuring a consistent development environment.
- **Bcrypt**: Library for password hashing to ensure user data security.
- **JWT (JSON Web Token)**: Standard for user authentication.

## ⚙️ API Endpoints

You can test the endpoints using tools like Postman or Insomnia.

### User Authentication

- `POST /api/users`: Create a new user.

  ```json
  { "name": "John", "email": "john@email.com", "password": "password123" }
  ```

- `POST /api/users/login`: Authenticate a user and return a JWT token.
  ```json
  { "email": "john@email.com", "password": "password123" }
  ```

### Product Management

- `GET /api/products/filter`: List products with filter and pagination options.

  - Example: `GET /api/products/filter?category=food&limit=10&page=1`

- `POST /api/products`: Create a new product. **(Requires JWT token)**
  - Request `body` example:
  ```json
  {
    "name": "Premium Cat Food",
    "description": "High-quality cat food...",
    "price": 89.9,
    "stock": 200,
    "type_animal": "cat",
    "category": "food"
  }
  ```

### Shopping Cart

- `GET /api/basket`: List the authenticated user’s cart items. **(Requires JWT token)**
- `POST /api/basket/add`: Add a product to the cart. **(Requires JWT token)**

  ```json
  { "productId": "PRODUCT_ID", "quantity": 2 }
  ```

- `POST /api/basket/remove`: Remove a product from the cart. **(Requires JWT token)**
  ```json
  { "productId": "PRODUCT_ID" }
  ```

### Orders

- `POST /api/orders`: Finalize the purchase and create a new order from the cart. **(Requires JWT token)**
- `GET /api/orders`: List all orders of the authenticated user. **(Requires JWT token)**
