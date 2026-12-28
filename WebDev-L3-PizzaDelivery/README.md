# Forno Atelier: Pizza Delivery App

A full-stack pizza ordering app built for the Oasis Infobyte (OIBSIP) Web Development internship, Level 3. Customers can browse a menu, build a custom pizza, check out and track their order. Kitchen staff manage orders and ingredient stock from a staff portal.

## Screenshots

### Menu
![Menu page](screenshots/menu.png)

### Custom pizza builder
![Custom pizza builder](screenshots/builder.png)

### Order tray
![Order tray](screenshots/tray.png)

### Live order tracking
![My orders](screenshots/orders.png)

### Staff portal
![Staff portal](screenshots/staff.png)

## Features

**Customers**
- Sign up and sign in (passwords are hashed, login uses a JWT token)
- Browse ready-made pizzas with Veg / Non-Veg filter and search
- Build a custom pizza in four steps (base, sauce, cheese, vegetables) with a live pizza preview and live price
- Order tray with quantity controls, saved in the browser
- Checkout (payment is simulated for testing)
- My Orders with a status tracker: Order Received, In Kitchen, Sent to Delivery

**Staff (admin)**
- Staff Portal with all orders, counters per status, and status buttons
- Stock page showing every ingredient, low-stock warnings and a refill control
- Low-stock alert emails from the backend (sent to a test inbox, see the note below)

**General**
- Ingredient stock goes down automatically when an order is paid
- Out-of-stock ingredients cannot be selected
- Responsive layout for phones, tablets and desktops

## Tech stack

- **Frontend:** React (Vite), React Router, Axios
- **Backend:** Node.js, Express
- **Database:** MongoDB with Mongoose
- **Auth:** bcryptjs, JSON Web Tokens

## Project structure

    WebDev-L3-PizzaDelivery/
      backend/     Express API (routes, models, middleware, seed scripts)
      frontend/    React app (pages, components, context)

## Running it locally

You need Node.js and a MongoDB database (a free MongoDB Atlas cluster works).

### 1. Backend

    cd backend
    npm install

Create a file named `.env` in the `backend` folder with these values:

    MONGO_URI=your_mongodb_connection_string
    PORT=5000
    JWT_SECRET=any_long_random_text
    ADMIN_EMAIL=admin@example.com
    ADMIN_PASSWORD=choose_a_password

Fill the database and create the admin account (run each once):

    node seedInventory.js
    node seedAdmin.js

Warning: `seedInventory.js` deletes all existing ingredients and recreates them with a stock of 50. Do not run it again unless you want to reset the stock.

Start the server:

    node server.js

You should see "MongoDB connected" and "Server on port 5000".

### 2. Frontend

In a second terminal:

    cd frontend
    npm install
    npm run dev

Open http://localhost:5173

### 3. Using the app

- Register a normal account to order as a customer.
- Sign in with the `ADMIN_EMAIL` and `ADMIN_PASSWORD` from your `.env` to open the Staff Portal (link in the footer).

## API overview

| Method | Route | Access | Purpose |
|---|---|---|---|
| POST | /api/auth/register | public | Create an account |
| POST | /api/auth/login | public | Sign in, returns a token |
| GET | /api/auth/me | signed in | Current user |
| GET | /api/inventory | signed in | List ingredients |
| POST | /api/inventory | admin | Add an ingredient |
| PUT | /api/inventory/:id | admin | Update an ingredient |
| POST | /api/orders | signed in | Create an order |
| GET | /api/orders/mine | signed in | My orders |
| GET | /api/orders | admin | All orders |
| PUT | /api/orders/:id/status | admin | Change order status |
| POST | /api/orders/:id/pay | signed in | Pay for an order (simulated) |

## Known limitations

- Payment is simulated. No real payment provider is connected.
- Order status updates refresh every 10 seconds instead of using WebSockets.
- Email verification at sign-up is not implemented.
- The Pepperoni pizza is marked "Coming soon" because there is no pepperoni ingredient in the database.
- Ready-made pizzas are fixed recipes made from the ingredients in the database, so their prices are the sum of those ingredients.
- Stock alert emails use an Ethereal test account, so they are not delivered to a real inbox. The backend prints an "Email preview link" in its terminal, and opening that link shows the email.

## Author

Built by ENAS RAMADAN as part of the Oasis Infobyte internship.