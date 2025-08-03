# Angular Store App

A modern Angular e-commerce application that displays products from the FakeStore API with a clean, responsive UI.

## Features

- **Product Listing**: Browse all available products with images, titles, prices, and categories
- **Product Details**: View detailed product information including descriptions and ratings
- **Category Filtering**: Filter products by category
- **Responsive Design**: Mobile-friendly interface using Bootstrap
- **Loading States**: Proper loading indicators and error handling
- **Modern Angular**: Built with Angular 20+ using standalone components

## Technologies Used

- **Angular 20+**: Latest version with standalone components
- **Bootstrap 5**: For responsive UI components
- **RxJS**: For reactive programming and HTTP requests
- **FakeStore API**: For product data

## Project Structure

```
src/
├── app/
│   ├── core/
│   │   ├── interfaces/     # TypeScript interfaces
│   │   └── services/       # API services
│   ├── products/
│   │   ├── components/     # Product-related components
│   │   ├── pages/          # Page components
│   │   └── products.module.ts
│   ├── shared/
│   │   └── components/     # Reusable components (Loader, Error)
│   ├── app.component.ts
│   ├── app.routes.ts
│   └── app.config.ts
└── main.ts
```

## Getting Started

### Prerequisites

- Node.js (version 18 or higher)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

### Development

Start the development server:
```bash
npm start
```

The application will be available at `http://localhost:4200`

### Build

Build the application for production:
```bash
npm run build
```

## API Integration

The application uses the [FakeStore API](https://fakestoreapi.com/) to fetch product data:

- **All Products**: `GET /products`
- **Product by ID**: `GET /products/{id}`
- **Categories**: `GET /products/categories`
- **Products by Category**: `GET /products/category/{category}`

## Key Components

### Products Page
- Displays all products in a grid layout
- Shows product images, titles, prices, and categories
- Handles loading and error states
- Supports category filtering

### Product Detail
- Shows detailed product information
- Displays product image, title, price, description, and rating
- Includes navigation back to products list

### Categories Page
- Lists all available product categories
- Clicking a category navigates to filtered products

### Shared Components
- **Loader**: Spinning indicator for loading states
- **Error**: Error message display component

## Routing

- `/products` - Main products page
- `/products/:id` - Product detail page
- `/products/categories` - Categories page
- `/products/categories/:name` - Products filtered by category

## Styling

The application uses Bootstrap 5 for responsive design with custom SCSS for additional styling:

- Responsive grid system
- Card-based product layout
- Hover effects on product cards
- Clean navigation bar
- Mobile-friendly design

## Error Handling

- HTTP request error handling with user-friendly messages
- Loading states for better UX
- Graceful fallbacks for missing data

## Performance

- Lazy loading for the products module
- Optimized bundle sizes
- Efficient change detection with OnPush strategy
- Proper memory management with RxJS operators
