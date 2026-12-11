# 🛒 GroceryGo – Full-Stack Grocery Shopping Application

GroceryGo is a full-stack grocery shopping web application developed as part of the **SWYNEX Internship Program**.

The application combines a React frontend, Node.js and Express backend, and MongoDB Atlas database to provide a smooth grocery shopping experience.

Users can browse products, search for groceries, explore categories, manage their shopping cart, and complete a checkout demonstration.

## 🌐 Live Deployment

- **Frontend:** https://swynex-complete-deployed-application-cex7v09r3-grocery-go.vercel.app/
- **Backend:** https://swynex-complete-deployed-application-55tc.onrender.com
- **Products API:** https://swynex-complete-deployed-application-55tc.onrender.com/api/products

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

### Tools & Deployment
- Git and GitHub
- Postman
- Render – Backend Deployment
- Vercel – Frontend Deployment

## ✨ Features

### Backend API & Database
- Create new grocery products.
- Retrieve all products.
- Retrieve individual products by ID.
- Update existing product details.
- Delete products.
- Validate incoming request data using Joi.
- Handle invalid input with appropriate error responses.
- Store product information in MongoDB Atlas.
- Implement RESTful API endpoints.

### Frontend Integration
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

### Deployment
- Backend deployed on Render.
- Frontend deployed on Vercel.
- MongoDB Atlas used as the cloud database.
- Frontend connected to the deployed backend API.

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
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

## 🔗 API Endpoints

**Production Base URL:**

```text
https://swynex-complete-deployed-application-55tc.onrender.com/api/products
```

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/products` | Add a product |
| GET | `/api/products` | Retrieve all products |
| GET | `/api/products/:id` | Retrieve product by ID |
| PUT | `/api/products/:id` | Update product |
| DELETE | `/api/products/:id` | Delete product |

## 📦 Product Data Example

```json
{
  "name": "Amul Milk",
  "description": "Fresh and healthy full cream milk",
  "price": 72,
  "category": "Dairy",
  "stock": 100
}
```

## ⚙️ Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/Rahul162424/SWYNEX-Complete-Deployed-Application.git
```

### 2. Navigate to the project directory

```bash
cd SWYNEX-Complete-Deployed-Application
```

### 3. Install backend dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory.

```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
```

Never upload your actual `.env` file or database credentials to GitHub.

### 5. Start the backend server

```bash
node server.js
```

Backend runs locally at:

```text
http://localhost:5000
```

### 6. Install frontend dependencies

Open a second terminal:

```bash
cd frontend
npm install
```

### 7. Configure the frontend API URL

Create a `.env` file inside the `frontend` directory:

```env
VITE_API_URL=http://localhost:5000/api
```

### 8. Start the frontend

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

## 🧪 Testing

### Backend API Testing

CRUD operations were tested using Postman.

- POST – Product creation.
- GET – Retrieve all products.
- GET by ID – Retrieve individual products.
- PUT – Update product details.
- DELETE – Remove a product.
- Validation – Empty name, negative price and negative stock.

### Frontend Testing

- Product fetching from the backend API.
- Product search functionality.
- Add to Cart functionality.
- Quantity increment and decrement.
- Remove products from cart.
- Automatic total price calculation.
- Checkout form validation.
- Order confirmation screen.
- Responsive layout testing.

## 📱 Responsive Design

GroceryGo is designed to provide a consistent shopping experience across:

- Desktop computers.
- Tablets.
- Mobile devices.

## 🔒 Security

- Environment variables are used for sensitive configuration.
- `.env` files are excluded using `.gitignore`.
- Request data is validated before processing.
- Database credentials are not included in the repository.

## 👨‍💻 Author

**Kavy Jain**

## 📌 Internship Details

**Organization:** SWYNEX Technologies

**Project:** GroceryGo – Full-Stack Grocery Shopping Application

**Internship Tasks:**
- Backend API and Database Implementation.
- Frontend Integration.
- Complete Application Deployment.

Developed as part of the SWYNEX Internship Program.