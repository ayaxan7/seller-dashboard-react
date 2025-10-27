# E-Commerce Vendor Dashboard - React Version# React + Vite



A real-time e-commerce vendor dashboard built with **React**, **Vite**, and **Firebase Firestore**. This application displays products with automatic updates and includes search functionality.This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.



## 🚀 FeaturesCurrently, two official plugins are available:



- ✅ **Real-time Updates**: Products automatically update when Firestore data changes- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh

- 🔍 **Search Functionality**: Search products by name or vendor email with debouncing- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

- 📱 **Responsive Design**: Works seamlessly on desktop and mobile devices

- 🔥 **Firebase Integration**: Connected to Firebase Firestore for data management## React Compiler

- ⚛️ **Modern React**: Built with React 18+ using functional components and hooks

- ⚡ **Vite**: Lightning-fast development with hot module replacementThe React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).



## 📋 Prerequisites## Expanding the ESLint configuration



- Node.js (v14 or higher)If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

- npm or yarn
- Firebase project with Firestore enabled

## 🛠️ Installation

### 1. Navigate to the project directory
```bash
cd seller-dashboard-react
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure Firebase
Open the `.env` file in the project root and update with your Firebase credentials:

```properties
VITE_FIREBASE_API_KEY=your_api_key_here
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain_here
VITE_FIREBASE_PROJECT_ID=your_project_id_here
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket_here
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id_here
VITE_FIREBASE_APP_ID=your_app_id_here
```

**How to get Firebase credentials:**
- Go to [Firebase Console](https://console.firebase.google.com)
- Select your project > Project Settings > General
- Scroll to "Your apps" and copy the config values

### 4. Start the development server
```bash
npm run dev
```

### 5. Open your browser
Navigate to `http://localhost:5173` (or the URL shown in terminal)

## 📁 Project Structure

```
seller-dashboard-react/
├── src/
│   ├── components/              # React components
│   │   ├── Header.jsx           # Header with search and refresh
│   │   ├── ProductCard.jsx      # Individual product card
│   │   ├── ProductContainer.jsx # Product grid container
│   │   └── Toast.jsx            # Toast notification component
│   ├── hooks/                   # Custom React hooks
│   │   ├── useFirestore.js      # Firebase data fetching hooks
│   │   └── useSearch.js         # Search with debouncing hook
│   ├── firebase.js              # Firebase configuration
│   ├── App.jsx                  # Main App component
│   ├── App.css                  # Application styles
│   ├── main.jsx                 # React entry point
│   └── index.css                # Global styles
├── .env                         # Environment variables (Firebase config)
├── index.html                   # HTML template
├── package.json                 # Dependencies and scripts
├── vite.config.js               # Vite configuration
└── README.md                    # This file
```

## 🔧 Configuration

### Environment Variables

All Firebase configuration is stored in the `.env` file. Variables must be prefixed with `VITE_` to be accessible in the client.

### Firebase Firestore Setup

1. Create a Firebase project at https://console.firebase.google.com
2. Enable **Firestore Database**
3. Create a `products` collection with documents containing:
   - `name` (string) - Product name
   - `price` (number) - Product price
   - `description` (string) - Product description
   - `imageUrl` (string, optional) - Product image URL
   - `vendorId` (string) - Vendor identifier
   - `email` (string, optional) - Vendor email

**Optional collections:**
- `vendors` - Vendor profile information
- `users` - User profile information

## 🎯 Available Scripts

### Development
```bash
npm run dev
```
Starts the development server with hot module replacement at `http://localhost:5173`

### Production Build
```bash
npm run build
```
Creates an optimized production build in the `dist/` directory

### Preview Production Build
```bash
npm run preview
```
Preview the production build locally before deployment

### Lint
```bash
npm run lint
```
Run ESLint to check for code quality issues

## 🚢 Deployment Options

### Option 1: Firebase Hosting
```bash
npm install -g firebase-tools
firebase login
firebase init hosting
npm run build
firebase deploy --only hosting
```

### Option 2: Vercel
```bash
npm install -g vercel
npm run build
vercel
```

### Option 3: Netlify
```bash
npm install -g netlify-cli
npm run build
netlify deploy --prod --dir=dist
```

### Option 4: GitHub Pages
1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add to package.json:
   ```json
   "homepage": "https://yourusername.github.io/seller-dashboard-react",
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```
3. Deploy: `npm run deploy`

## 🧩 Key Components

### Custom Hooks

#### `useProducts()`
Fetches products from Firestore with real-time updates using `onSnapshot`.

**Returns:**
- `products` - Array of product objects
- `loading` - Boolean loading state
- `error` - Error message if any
- `vendorMap` - Map of vendor IDs to emails

#### `useVendorProfiles()`
Fetches vendor profile information from the `vendors` collection.

#### `useUserProfiles()`
Fetches user profile information from the `users` collection.

#### `useSearch(items, delay)`
Implements search functionality with debouncing.

**Parameters:**
- `items` - Array of items to search
- `delay` - Debounce delay in milliseconds (default: 300)

**Returns:**
- `searchTerm` - Current search term
- `setSearchTerm` - Function to update search term
- `filteredItems` - Filtered array based on search

### React Components

#### `<Header />`
Navigation and search interface with refresh button.

**Props:**
- `searchTerm` - Current search value
- `onSearchChange` - Callback for search input changes
- `onRefresh` - Callback for refresh button click

#### `<ProductCard />`
Displays individual product information with image, name, price, description, and vendor contact.

**Props:**
- `product` - Product object with fields: id, name, price, description, imageUrl, vendorId, email

#### `<ProductContainer />`
Grid layout for product cards with loading, error, and empty states.

**Props:**
- `products` - Array of products to display
- `loading` - Boolean loading state
- `error` - Error message string

#### `<Toast />`
Notification system for user feedback (info/error messages).

**Props:**
- `message` - Message to display
- `type` - Message type ('info' or 'error')
- `onClose` - Callback when toast closes

## 🔍 Differences from Original HTML/JS Project

This React version improves upon the original:

| Feature | Original | React Version |
|---------|----------|---------------|
| Architecture | Imperative DOM manipulation | Declarative component-based |
| State Management | Global variables | React hooks (useState, useEffect) |
| Code Organization | Single file | Modular components & hooks |
| Environment Variables | Custom loader | Vite's import.meta.env |
| Build System | None | Vite with tree-shaking & code splitting |
| Developer Experience | Basic | HMR, JSX, React DevTools |
| Reusability | Low | High with custom hooks |
| Type Safety Ready | No | Can easily add TypeScript |

## 🎨 Customization

### Change Currency
Edit `src/components/ProductCard.jsx`:
```javascript
const priceFormatter = new Intl.NumberFormat(undefined, { 
  style: 'currency', 
  currency: 'USD', // Change to your currency
  maximumFractionDigits: 2 
});
```

### Modify Styles
Edit `src/App.css` to customize colors, fonts, and layout. CSS variables are defined in `:root` selector.

### Add More Features
- Authentication: Import Firebase Auth
- Add to Cart: Implement state management
- Filters: Extend search hook with category filters
- Pagination: Add pagination to product display

## 🐛 Troubleshooting

### Firebase errors
- Verify `.env` file has correct credentials
- Check Firestore security rules allow read access
- Ensure `products` collection exists with proper fields

### Build errors
- Clear node_modules: `rm -rf node_modules && npm install`
- Clear Vite cache: `rm -rf node_modules/.vite`
- Check Node version: `node --version` (should be v14+)

### Products not loading
- Open browser console for errors
- Verify Firebase config in `.env`
- Check network tab for Firestore requests
- Verify Firestore rules allow read access

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the repository
2. Create your feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a pull request

## 💬 Support

If you have questions or need help:
- Open an issue in the repository
- Check Firebase documentation: https://firebase.google.com/docs
- React documentation: https://react.dev
- Vite documentation: https://vitejs.dev

---

Built with ❤️ using React, Vite, and Firebase
