# 🛒 GroceryGo – Full-Stack Grocery Shopping Application

GroceryGo is a full-stack grocery shopping web application developed as part of the **SWYNEX Internship Program**.

The project combines a RESTful backend API with MongoDB database integration and a responsive React frontend to provide a smooth grocery shopping experience. Users can browse grocery products, search for items, manage their shopping cart and complete a checkout demonstration.

---

## 🚀 Tech Stack

### Frontend
- React.js
- Vite
- JavaScript
- CSS3
- Axios
- React Router DOM
- Lucide React

### Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- Joi – Request Validation
- Postman – API Testing

---

## ✨ Features

### Task 2 – Backend API & Database

- Create new grocery products.
- Retrieve all products.
- Retrieve a product by ID.
- Update existing product details.
- Delete products.
- Validate incoming request data using Joi.
- Handle invalid input with appropriate error responses.
- Store product information in MongoDB Atlas.
- Implement RESTful API endpoints.

### Task 3 – Frontend Integration

- Responsive grocery shopping interface.
- Dynamic product listing fetched from the backend API.
- Search products by name.
- Browse grocery categories.
- Add products to shopping cart.
- Increase and decrease product quantities.
- Remove products from cart.
- Automatic cart total calculation.
- Checkout form with delivery details.
- Order summary and confirmation screen.
- Loading and error states.
- Mobile-responsive design.

---

## 📁 Project Structure

```text
GroceryGo/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Categories.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── Hero.jsx
│   │   │   └── Navbar.jsx
│   │   │
│   │   ├── context/
│   │   │   └── CartContext.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── Cart.jsx
│   │   │   └── Products.jsx
│   │   │
│   │   ├── services/
│   │   │   └── productApi.js
│   │   │
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
├── middleware/
│   └── validateProduct.js
│
├── models/
│   └── product.js
│
├── routes/
│   └── productRoutes.js
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

---

## 🔗 API Endpoints

**Base URL:**

`http://localhost:5000/api/products`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/products` | Add a product |
| GET | `/api/products` | Retrieve all products |
| GET | `/api/products/:id` | Retrieve product by ID |
| PUT | `/api/products/:id` | Update product |
| DELETE | `/api/products/:id` | Delete product |

---

## 📦 Product Data Example

```json
{
  "name": "Amul Milk",
  "description": "Fresh toned milk 1 litre",
  "price": 72,
  "category": "Dairy",
  "stock": 100
}
```

---

## ⚙️ Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/Rahul162424/SWYNEX-TASK-3-Frontend-Integration.git
```

### 2. Navigate to the project directory

```bash
cd SWYNEX-TASK-3-Frontend-Integration
```

### 3. Install backend dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory.

```env
PORT=5000
MONGO_URI=mongodb+srv://chakravatirahul7_db_user:luharRAHUL2026@cluster0.eqdhnc1.mongodb.net/?retryWrites=true&w=majority
```

**Important:** Replace the placeholder with your MongoDB Atlas connection string. Never upload your actual `.env` file to GitHub.

### 5. Start the backend server

```bash
node server.js
```

Backend runs at:

`http://localhost:5000`

### 6. Install frontend dependencies

Open a second terminal:

```bash
cd frontend
npm install
```

### 7. Start the frontend

```bash
npm run dev
```

Open the Local URL displayed by Vite in your browser.

---

## 🧪 Testing

### Backend API Testing

All CRUD operations were tested using Postman.

Tested operations:

- POST – Product creation.
- GET – Fetch all products.
- GET by ID – Fetch individual product.
- PUT – Update product details.
- DELETE – Remove a product.
- Validation – Empty name, negative price and negative stock.

### Frontend Testing

- Product fetching from MongoDB through the backend API.
- Product search functionality.
- Add to Cart functionality.
- Quantity increment and decrement.
- Remove products from cart.
- Automatic total price calculation.
- Checkout form validation.
- Order confirmation screen.
- Mobile responsiveness.

---

## 📱 Responsive Design

GroceryGo is designed to provide a consistent shopping experience across:

- Desktop computers.
- Tablets.
- Mobile devices.

The interface includes responsive navigation, product cards, category layouts, shopping cart and checkout sections.

---

## 🔒 Security

- Environment variables are stored in `.env`.
- Sensitive configuration files are excluded using `.gitignore`.
- Request data is validated before processing.
- `.env` and `node_modules` are not committed to GitHub.

---

## 👨‍💻 Author

**Rahul Chakravati**

---

## 📌 Internship Details

**Organization:** SWYNEX Technologies

**Project:** GroceryGo

- **Task 2:** Backend API & Database Implementation
- **Task 3:** Frontend Integration

Developed as part of the SWYNEX Internship Program.
