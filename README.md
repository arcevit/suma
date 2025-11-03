# Suma

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 20.3.5.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Folder Structure

```
suma/
├── src/
│   ├── app/
│   │   ├── core/                        # Core functionality
│   │   │   ├── api/                     # API configuration
│   │   │   │   └── api.ts               # Base API URL
│   │   │   ├── layout/                  # Layout components
│   │   │   │   ├── header-component.ts  # Header component
│   │   │   │   ├── header-component.html
│   │   │   │   └── nav-router-link/     # Navigation link component
│   │   │   └── utils/                   # Core utilities
│   │   ├── features/                    # Feature modules
│   │   │   ├── contact/                 # Contact feature
│   │   │   │   ├── contact-page.ts      # Contact page component
│   │   │   │   ├── contact-page.html
│   │   │   │   ├── components/          # Contact-specific components
│   │   │   │   └── services/            # Contact services
│   │   │   ├── home/                    # Home feature
│   │   │   │   ├── home-page.ts         # Home page component
│   │   │   │   └── home-page.html
│   │   │   └── product/                 # Product feature
│   │   │       ├── components/          # Product components
│   │   │       │   ├── cart-card/       # Cart item component
│   │   │       │   └── product-card/    # Product card component
│   │   │       ├── models/              # Product models
│   │   │       │   └── Product.ts       # Product interface
│   │   │       ├── pages/               # Product pages
│   │   │       │   ├── cart-page/       # Shopping cart page
│   │   │       │   ├── product/         # Single product page
│   │   │       │   └── products/        # Product list page
│   │   │       └── services/            # Product services
│   │   │           ├── product.ts       # Single product service
│   │   │           └── products.ts      # Products service (state mgmt)
│   │   ├── shared/                      # Shared components & services
│   │   │   ├── components/              # Reusable components
│   │   │   │   ├── button/              # Button component
│   │   │   │   ├── Input/               # Input component
│   │   │   │   ├── loading/             # Loading component
│   │   │   │   ├── error-pages/         # Error page components
│   │   │   │   │   └── not-found/       # 404 page
│   │   │   │   └── index.ts             # Component exports
│   │   │   └── services/                # Shared services
│   │   ├── app.config.ts                # Application configuration
│   │   ├── app.routes.ts                # Route definitions
│   │   ├── app.ts                       # Root component
│   │   ├── app.html                     # Root template
│   │   └── app.css                      # Root styles
│   ├── assets/                          # Static assets
│   │   ├── img1.png                     # Images
│   │   └── mocks/                       # Mock data
│   │       └── products.json            # Product mock data
│   ├── environments/                    # Environment configurations
│   │   ├── environment.ts               # Production environment
│   │   └── environment.development.ts   # Development environment
│   ├── index.html                       # Main HTML file
│   ├── main.ts                          # Application entry point
│   └── styles.css                       # Global styles
├── public/                              # Public static files
├── .github/                            # GitHub configuration
├── angular.json                        # Angular CLI configuration
├── tsconfig.json                       # TypeScript configuration
├── package.json                        # Dependencies
└── README.md                           # Project documentation
```

### Architecture Highlights

- **Feature-based structure**: Each feature (contact, home, product) has its own folder with components, services, and models
- **Signal-based state management**: Uses Angular signals for reactive state management
- **Standalone components**: All components are standalone (no NgModules)
- **Zone-less change detection**: Modern Angular performance optimization
- **Shared components**: Reusable UI components in the shared folder
- **Core services**: Application-wide services and utilities in the core folder
