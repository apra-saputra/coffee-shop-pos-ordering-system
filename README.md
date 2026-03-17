# ☕ Coffee Shop POS & Ordering System

A modern web-based Point of Sale (POS) and food/beverage ordering system tailored for Coffee Shop operations. Built with **Next.js** and **TypeScript**, this project emphasizes **CLEAN Architecture**, the **DRY (Don't Repeat Yourself)** principle, and a **Feature-Driven Development (FDD)** approach to ensure code scalability and maintainability.

## ✨ Key Features

The system divides the interface into 2 main layouts with specific roles:

### 1. 🧑‍💻 Guest / User Layout

- **Menu Catalog:** An interactive view to browse available food and beverages.

- **Self-Ordering:** Users can easily select products, adjust quantities, and place their orders.

- **Browser Storage:** Order data and shopping carts are saved locally in the user's browser (e.g., via Local Storage). This allows users to track their order status and history without requiring a complex authentication system.

### 2. 🛡️ Admin Layout

- **Content Management:** A dedicated dashboard for cafe administrators to manage the menu, update details, and control product availability.

- **Product Archiving (Soft Delete):** Out-of-stock or discontinued products can be archived. This hides them from the guest view without permanently deleting them from the database, preserving the integrity of past transaction records.

## 🛠️ Tech Stack

- **Framework:** [Next.js](https://nextjs.org/)

- **Language:** [TypeScript](https://www.typescriptlang.org/)

- **ORM:** [Prisma](https://www.prisma.io/)

- **Database:** SQLite (Currently used as a temporary database for rapid development; easily migratable to PostgreSQL or MySQL for production).

## 🏗️ Architecture & Methodology

This project strictly adheres to software engineering best practices:

- **CLEAN Architecture:** Clear separation of concerns between the presentation layer, business logic, and data access layer.

- **DRY (Don't Repeat Yourself):** High reusability of UI components, hooks, and utility functions to minimize code duplication.

- **Feature-Driven Development (FDD):** The codebase is organized by feature domains (e.g., `features/orders`, `features/products`) rather than by file types. This ensures that each module is isolated, testable, and easier to scale.

## 🚀 Getting Started (Local Development)

Follow these steps to set up and run the project on your local machine:

1.  **Clone the repository**

    ```bash

    git clone [https://github.com/username/coffee-shop-pos.git](https://github.com/username/coffee-shop-pos.git)

    cd coffee-shop-pos

    ```

2.  **Install dependencies**

    ```Bash

    npm install

    ```

3.  **Set up Environment Variables**

    Create a .env file in the root directory and add your SQLite database URL:

    ```Bash

    DATABASE_URL="file:./dev.db"

    ```

4.  **Set up the Database**

    Generate the Prisma Client and sync your database schema:

    ```Bash

    npx prisma generate

    npx prisma db push

    ```

5.  **Run the Development Server**

    ```Bash

    npm run dev

    ```

    Open http://localhost:3000 in your browser to view the application.