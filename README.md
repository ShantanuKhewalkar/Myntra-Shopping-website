# Myntra Clone Setup Guide

You requested a backend for this project. Since `node` appears to be missing from your system, you will need to install it to run the backend server.

## 1. Install Node.js
1. Go to [nodejs.org](https://nodejs.org/).
2. Download and install the LTS version for Windows.
3. Restart your terminal (or VS Code) to ensure `node` and `npm` commands work.

## 2. Install Dependencies
Once Node is installed, run this command in the project folder root:
```bash
npm install
```
This will install `express` and `cors` which are defined in `package.json`.

## 3. Run the Backend
Start the server with:
```bash
npm start
```
You should see: `Server running on http://localhost:3000`

## 4. Run the Frontend
Simply open `index.html` in your browser. It will now try to fetch products from the server.
- If the server is **running**, you will see the products load.
- If the server is **not running**, you will see a "Failed to load products" error.

## Project Structure
- `server.js`: The backend API handling product data.
- `index.html`: The main page.
- `css/`: Styles.
- `js/script.js`: Frontend logic (now fetches from API).
