# Angular Store App

A modern e-commerce product catalog application built with Angular 20, showcasing products from the Fake Store API with advanced features like search, pagination, and responsive design.

## 🚀 Features

### Core Features
- **Product Catalog**: Browse all products with images, titles, and prices
- **Product Details**: View detailed product information including description, category, and ratings
- **Category Navigation**: Browse products by categories
- **Responsive Design**: Mobile-first responsive layout using Bootstrap 5
- **Modern UI**: Clean, modern interface with smooth animations and hover effects

### Advanced Features
- **Search Functionality**: Real-time search through product titles
- **Pagination**: Navigate through products with pagination controls
- **Loading States**: Elegant loading spinners during API calls
- **Error Handling**: User-friendly error messages for failed requests
- **Navigation**: Intuitive navigation with active route highlighting

## 🛠️ Technology Stack

- **Angular 20**: Latest Angular framework with standalone components
- **TypeScript**: Type-safe development
- **Bootstrap 5**: Responsive CSS framework
- **Angular Material**: UI components and theming
- **RxJS**: Reactive programming for API calls
- **Font Awesome**: Modern icons
- **SCSS**: Enhanced CSS with variables and mixins

## 📁 Project Structure

```
src/
├── app/
│   ├── core/
│   │   ├── interfaces/
│   │   │   └── product.ts           # Product and Category interfaces
│   │   └── services/
│   │       └── product.ts           # ProductService with API calls
│   ├── shared/
│   │   ├── components/
│   │   │   ├── loader.ts            # Loading spinner component
│   │   │   ├── error.ts             # Error message component
│   │   │   ├── search/
│   │   │   │   └── search.ts        # Search input component
│   │   │   └── pagination/
│   │   │       └── pagination.ts    # Pagination component
│   │   └── pipes/
│   │       └── truncate-pipe.ts     # Text truncation pipe
│   ├── products/
│   │   ├── components/
│   │   │   ├── product-list/        # Product grid component
│   │   │   └── product-detail/      # Product details component
│   │   └── pages/
│   │       ├── products-page/       # Products page container
│   │       ├── categories-page/     # Categories listing page
│   │       └── category-products/   # Category-specific products
│   ├── environments/
│   │   └── environment.ts           # API configuration
│   ├── app.routes.ts               # Application routing
│   ├── app.config.ts               # App configuration
│   └── app.ts                      # Root component
└── styles.scss                     # Global styles
```

## 🌐 API Integration

The application integrates with the [Fake Store API](https://fakestoreapi.com/) using the following endpoints:

1. **GET /products** - Fetch all products
2. **GET /products/{id}** - Fetch single product details
3. **GET /products/categories** - Fetch all categories
4. **GET /products/category/{categoryName}** - Fetch products by category

## 🔧 Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- npm (v9 or higher)
- Angular CLI (v20 or higher)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd angular-store-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   # or
   ng serve
   ```

4. **Open your browser**
   Navigate to `http://localhost:4200`

### Build for Production

```bash
npm run build
# or
ng build --configuration production
```

The build artifacts will be stored in the `dist/` directory.

## 🧪 Testing

Run unit tests:
```bash
npm test
# or
ng test
```

## 📱 Responsive Design

The application is fully responsive and optimized for:
- **Desktop**: Full-width layout with 3-column product grid
- **Tablet**: 2-column product grid with adjusted spacing
- **Mobile**: Single-column layout with touch-friendly interactions

## 🎨 UI/UX Features

- **Modern Card Design**: Clean product cards with hover effects
- **Smooth Animations**: CSS transitions for better user experience
- **Loading States**: Skeleton loaders and spinners
- **Error Boundaries**: Graceful error handling with retry options
- **Accessibility**: ARIA labels and keyboard navigation support

## 🔍 Search & Filtering

- **Real-time Search**: Filter products by title as you type
- **Category Filtering**: Browse products by specific categories
- **Results Count**: Display number of matching products
- **No Results State**: Helpful message when no products match

## 📄 Pagination

- **Page Navigation**: Navigate through product pages
- **Items Per Page**: Configurable number of items (default: 6)
- **Smart Controls**: Previous/Next buttons with disabled states
- **Page Numbers**: Click directly on page numbers

## 🚀 Performance Optimizations

- **Lazy Loading**: Components loaded on demand
- **OnPush Change Detection**: Optimized change detection strategy
- **HTTP Caching**: Efficient API response caching
- **Image Optimization**: Proper image sizing and loading

## 🔧 Configuration

### Environment Configuration

Update `src/app/environments/environment.ts`:

```typescript
export const environment = {
  production: false,
  apiUrl: 'https://fakestoreapi.com'
};
```

### Pagination Settings

Modify items per page in `product-list.component.ts`:

```typescript
itemsPerPage: number = 6; // Change this value
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit your changes: `git commit -am 'Add feature'`
4. Push to the branch: `git push origin feature-name`
5. Submit a pull request

## 📝 Notes for Evaluation

### Architecture Decisions
- **Standalone Components**: Using Angular's latest standalone component approach
- **Feature-based Structure**: Organized by features (products, shared, core)
- **Service Layer**: Centralized API calls in ProductService
- **Type Safety**: Full TypeScript interfaces for all API responses

### Best Practices Implemented
- **Reactive Programming**: RxJS operators for API handling
- **Error Handling**: Comprehensive error states and user feedback
- **Loading States**: User-friendly loading indicators
- **Responsive Design**: Mobile-first approach with Bootstrap
- **Code Organization**: Clear separation of concerns

### Bonus Features Implemented
- ✅ Search functionality with real-time filtering
- ✅ Pagination with configurable page size
- ✅ Modern UI with animations and hover effects
- ✅ Comprehensive error handling
- ✅ Loading states throughout the application

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- [Fake Store API](https://fakestoreapi.com/) for providing the product data
- [Angular Team](https://angular.dev/) for the amazing framework
- [Bootstrap](https://getbootstrap.com/) for the responsive CSS framework
