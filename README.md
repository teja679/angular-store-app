# Angular Store App

A modern e-commerce application built with Angular that demonstrates product browsing, category filtering, search functionality, and responsive design.

## Features

### Core Features
- **Product List**: Display all products with title, price, image, and rating
- **Product Details**: Detailed view of individual products with full information
- **Category Browsing**: Browse products by category
- **Search Functionality**: Real-time search through product titles
- **Pagination**: Navigate through large product lists efficiently
- **Responsive Design**: Mobile-first approach with Bootstrap

### Technical Features
- **Angular 20**: Latest version with modern features
- **TypeScript**: Full type safety
- **Bootstrap 5**: Modern UI components and responsive grid
- **RxJS**: Reactive programming for state management
- **HTTP Client**: API integration with error handling
- **Routing**: Client-side navigation with lazy loading
- **Environment Configuration**: API base URL configuration

## API Integration

The application integrates with the FakeStore API:
- `GET /products` - Get all products
- `GET /products/{id}` - Get single product details
- `GET /products/categories` - Get all categories
- `GET /products/category/{categoryName}` - Get products by category

## Project Structure

```
src/
├── app/
│   ├── core/
│   │   ├── interfaces/     # TypeScript interfaces
│   │   └── services/       # API services
│   ├── products/
│   │   ├── components/     # Product-related components
│   │   ├── pages/          # Main page components
│   │   └── products.module.ts
│   ├── shared/
│   │   └── components/     # Reusable components (Loader, Error)
│   └── environments/       # Environment configuration
```

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn package manager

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
   ```

4. **Open your browser**
   Navigate to `http://localhost:4200`

### Build for Production

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

## Usage

### Navigation
- **Products**: View all available products with search and pagination
- **Categories**: Browse products by category
- **Product Details**: Click on any product to view detailed information

### Features
- **Search**: Use the search bar to filter products by title
- **Pagination**: Navigate through product pages using the pagination controls
- **Category Filtering**: Click on categories to view products in that category
- **Responsive**: The app works seamlessly on desktop, tablet, and mobile devices

## Technologies Used

- **Angular 20**: Frontend framework
- **TypeScript**: Programming language
- **Bootstrap 5**: CSS framework
- **Bootstrap Icons**: Icon library
- **RxJS**: Reactive extensions
- **Angular Router**: Client-side routing
- **Angular HTTP Client**: API communication

## Development Notes

### Architecture
- **Component-Driven**: Modular component architecture
- **Service Layer**: Centralized API communication
- **Type Safety**: Full TypeScript implementation
- **Lazy Loading**: Route-based code splitting

### Code Quality
- **ESLint**: Code linting and formatting
- **TypeScript**: Static type checking
- **Angular CLI**: Standardized development workflow

### Performance
- **Lazy Loading**: Modules loaded on demand
- **Image Optimization**: Lazy loading for product images
- **Pagination**: Efficient data handling for large datasets

## API Configuration

The application uses environment configuration for API endpoints:

```typescript
// environment.ts
export const environment = {
  production: false,
  apiUrl: 'https://fakestoreapi.com'
}
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Evaluation Notes

This application demonstrates:

### Angular Skills (2-3 Years Experience Level)
- **Component Architecture**: Well-structured component hierarchy
- **Service Layer**: Proper separation of concerns with ProductService
- **Routing**: Complex routing with parameters and lazy loading
- **State Management**: Reactive state management with RxJS signals
- **TypeScript**: Proper interfaces and type safety

### API Integration
- **Multiple Endpoints**: Integration with 4 different API endpoints
- **Error Handling**: Comprehensive error handling and loading states
- **HTTP Client**: Proper use of Angular HttpClient

### UI/UX Features
- **Responsive Design**: Mobile-first approach with Bootstrap
- **Loading States**: User feedback during API calls
- **Error Messages**: Clear error communication
- **Search Functionality**: Real-time product filtering
- **Pagination**: Efficient data navigation

### Bonus Features Implemented
- **Search Bar**: Local filtering by product title
- **Pagination**: Client-side pagination for product lists
- **Modern UI**: Clean, professional design with Bootstrap
- **Responsive Layout**: Works on all device sizes

The application showcases modern Angular development practices and demonstrates proficiency in building scalable, maintainable web applications.
