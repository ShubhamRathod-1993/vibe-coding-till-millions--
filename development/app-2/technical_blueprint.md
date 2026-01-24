# RecipeVault Technical Blueprint

## Tech Stack Selection

### Frontend
- **Framework**: Next.js 14
  - Justification: Provides server-side rendering for SEO, static site generation for performance, and API routes for backend integration.
- **Styling**: Tailwind CSS
  - Justification: Utility-first CSS framework for rapid UI development and customization.
- **UI Components**: shadcn/ui
  - Justification: Customizable, accessible, and modern UI components built on Radix UI.
- **State Management**: Zustand
  - Justification: Lightweight and flexible state management solution.
- **Authentication**: NextAuth.js
  - Justification: Comprehensive authentication solution with support for OAuth and email/password.
- **Image Optimization**: Next.js Image
  - Justification: Automatic image optimization for performance.

### Backend
- **Runtime**: Node.js
  - Justification: JavaScript runtime for scalable and efficient backend services.
- **Framework**: Express
  - Justification: Minimal and flexible web framework for Node.js.
- **Language**: TypeScript
  - Justification: Type safety and better developer experience.
- **Database**: PostgreSQL
  - Justification: Relational database with strong consistency and support for complex queries.
- **ORM**: Prisma
  - Justification: Modern database toolkit for TypeScript with type-safe queries.
- **Authentication**: JWT
  - Justification: Stateless authentication mechanism for secure API access.
- **File Upload**: AWS S3
  - Justification: Scalable and reliable cloud storage for recipe images.

### Third-Party Integrations
- **AWS S3**: For storing recipe images.
- **SendGrid**: For email notifications.
- **Google OAuth**: For social login.
- **Stripe**: For premium subscriptions.

## Database Schema Design

### User Model
```prisma
model User {
  id            String    @id @default(cuid())
  email         String    @unique
  username      String    @unique
  password      String
  name          String?
  avatar        String?
  role          Role      @default(USER)
  emailVerified Boolean   @default(false)
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt

  // Relations
  recipes       Recipe[]
  ratings       Rating[]
  reviews       Review[]
  collections   Collection[]

  @@index([email])
  @@index([username])
}

enum Role {
  USER
  ADMIN
  MODERATOR
}
```

### Recipe Model
```prisma
model Recipe {
  id            String    @id @default(cuid())
  title         String
  description   String?
  imageUrl      String?
  ingredients   Json
  instructions  Json
  userId        String
  user          User      @relation(fields: [userId], references: [id], onDelete: Cascade)
  ratings       Rating[]
  reviews       Review[]
  collections   CollectionRecipe[]
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt

  @@index([title])
  @@index([userId])
}
```

### Rating Model
```prisma
model Rating {
  id        String   @id @default(cuid())
  recipeId  String
  userId    String
  score     Int
  recipe    Recipe   @relation(fields: [recipeId], references: [id], onDelete: Cascade)
  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  createdAt DateTime @default(now())

  @@index([recipeId])
  @@index([userId])
  @@unique([recipeId, userId])
}
```

### Review Model
```prisma
model Review {
  id        String   @id @default(cuid())
  recipeId  String
  userId    String
  content   String
  recipe    Recipe   @relation(fields: [recipeId], references: [id], onDelete: Cascade)
  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@index([recipeId])
  @@index([userId])
}
```

### Collection Model
```prisma
model Collection {
  id          String             @id @default(cuid())
  name        String
  description String?
  userId      String
  isPublic    Boolean            @default(false)
  user        User               @relation(fields: [userId], references: [id], onDelete: Cascade)
  recipes     CollectionRecipe[]
  createdAt   DateTime           @default(now())
  updatedAt   DateTime           @updatedAt

  @@index([userId])
  @@index([name])
}
```

### CollectionRecipe Model
```prisma
model CollectionRecipe {
  id            String    @id @default(cuid())
  collectionId  String
  recipeId      String
  collection    Collection @relation(fields: [collectionId], references: [id], onDelete: Cascade)
  recipe        Recipe    @relation(fields: [recipeId], references: [id], onDelete: Cascade)
  createdAt     DateTime  @default(now())

  @@index([collectionId])
  @@index([recipeId])
  @@unique([collectionId, recipeId])
}
```

## API Endpoint Specification

### Authentication Endpoints
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `POST /api/auth/refresh` - Refresh access token
- `GET /api/auth/me` - Get current user

### Recipe Endpoints
- `GET /api/recipes` - Get all recipes (with pagination, filtering, sorting)
- `GET /api/recipes/:id` - Get recipe by ID
- `POST /api/recipes` - Create new recipe
- `PUT /api/recipes/:id` - Update recipe
- `DELETE /api/recipes/:id` - Delete recipe
- `GET /api/recipes/user/:userId` - Get recipes by user

### Rating Endpoints
- `POST /api/ratings` - Rate a recipe
- `GET /api/ratings/recipe/:recipeId` - Get ratings for a recipe
- `GET /api/ratings/user/:userId` - Get ratings by user

### Review Endpoints
- `POST /api/reviews` - Add a review
- `GET /api/reviews/recipe/:recipeId` - Get reviews for a recipe
- `GET /api/reviews/user/:userId` - Get reviews by user
- `PUT /api/reviews/:id` - Update review
- `DELETE /api/reviews/:id` - Delete review

### Collection Endpoints
- `GET /api/collections` - Get all collections (with pagination)
- `GET /api/collections/:id` - Get collection by ID
- `POST /api/collections` - Create new collection
- `PUT /api/collections/:id` - Update collection
- `DELETE /api/collections/:id` - Delete collection
- `GET /api/collections/user/:userId` - Get collections by user
- `POST /api/collections/:id/recipes` - Add recipe to collection
- `DELETE /api/collections/:id/recipes/:recipeId` - Remove recipe from collection

### User Endpoints
- `GET /api/users` - Get all users (admin)
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user
- `GET /api/users/:id/profile` - Get user profile

## Page/View Architecture

### Public Pages
- `/` - Landing page
- `/about` - About page
- `/contact` - Contact page
- `/login` - User login page
- `/register` - User registration page
- `/forgot-password` - Password recovery request
- `/reset-password/:token` - Password reset form
- `/recipes` - Recipe listing page
- `/recipes/:id` - Recipe detail page
- `/search` - Search page

### Protected Pages (Requires Authentication)
- `/dashboard` - User dashboard
- `/profile` - User profile management
- `/recipes/create` - Create recipe page
- `/recipes/:id/edit` - Edit recipe page
- `/collections` - Collections listing page
- `/collections/create` - Create collection page
- `/collections/:id` - Collection detail page
- `/collections/:id/edit` - Edit collection page
- `/settings` - User settings page

### Admin Pages (Requires Admin Role)
- `/admin` - Admin dashboard
- `/admin/users` - User management
- `/admin/recipes` - Recipe management
- `/admin/analytics` - Analytics dashboard

## UI/UX Specifications

### Color Palette
- **Primary**: `#4CAF50` (Green) - Main brand color for primary actions
- **Secondary**: `#FFC107` (Amber) - Secondary actions and accents
- **Accent**: `#FF5722` (Deep Orange) - Highlights and special elements
- **Success**: `#8BC34A` (Light Green) - Positive actions/states
- **Warning**: `#FF9800` (Orange) - Caution states
- **Error**: `#F44336` (Red) - Error states
- **Neutrals**: Gray scale from `#F5F5F5` to `#212121` for text and backgrounds

### Typography
- **Headings**: Inter, h1: `text-5xl/6xl font-bold`, h2: `text-3xl/4xl font-semibold`, h3: `text-2xl font-semibold`
- **Body**: Inter, `text-base md:text-lg font-normal`
- **Small text**: `text-sm font-normal`
- **Font weights**: 400 (normal), 500 (medium), 600 (semibold), 700 (bold)

### Component Styling
- **Cards**: Elevated with `shadow-sm hover:shadow-md`, rounded corners `rounded-lg/xl`
- **Buttons**: Clear hierarchy (primary, secondary, outline, ghost)
- **Inputs**: Consistent styling with focus states
- **Forms**: Clear labels, validation states, error messages
- **Modals**: Overlay with backdrop blur
- **Loading states**: Skeleton loaders and spinners

### Responsive Design
- **Breakpoints**: sm (640px), md (768px), lg (1024px), xl (1280px), 2xl (1536px)
- **Touch-friendly**: Minimum 44x44px tap targets
- **Optimized images**: Responsive images with different sizes

### Accessibility
- **WCAG 2.1 AA compliance**: Minimum compliance level
- **Keyboard navigation**: All interactive elements accessible via keyboard
- **Focus management**: Clear focus indicators, logical focus order
- **ARIA labels**: Proper ARIA attributes for screen readers
- **Color contrast**: Minimum 4.5:1 for normal text, 3:1 for large text
- **Alt text**: Descriptive alt text for images
- **Form labels**: Proper labels for form inputs
- **Error messages**: Clear, accessible error messages

## Security Architecture

### Authentication Flow
1. User registers with email and password.
2. Password is hashed with bcrypt.
3. User logs in with email and password.
4. JWT token is generated and sent to the client.
5. Client stores token in httpOnly cookie.
6. Subsequent requests include the token for authentication.

### Authorization Rules
- **Public**: No authentication required
- **Authenticated**: Requires valid user session
- **Role-Based**: Requires specific role (USER/ADMIN/MODERATOR)
- **Owner-Only**: Can only access/modify own resources
- **Admin-Only**: Requires admin role

### Protected Routes Implementation
```typescript
// Middleware example
const requireAuth = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  next();
};

const requireRole = (role: Role) => (req, res, next) => {
  if (!req.user || req.user.role !== role) {
    return res.status(403).json({ error: 'Forbidden' });
  }
  next();
};
```

### OAuth Integration
- Google OAuth
- GitHub OAuth
- Twitter/X OAuth

## Performance Strategy

### Caching Strategy
```typescript
// Next.js cache headers
export const revalidate = 3600; // ISR: revalidate every hour

// Service Worker caching (PWA)
// Cache-first for static assets
// Network-first for dynamic content

// Browser caching via headers
res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
```

### Image Optimization
```typescript
// Example with next/image
<Image
  src="/hero.jpg"
  alt="Hero"
  width={1200}
  height={600}
  priority // for above-the-fold images
  placeholder="blur"
  quality={85}
/>
```

### Code Splitting & Lazy Loading
```typescript
// Route-based code splitting
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Profile = lazy(() => import('./pages/Profile'));

// Component-based lazy loading
const HeavyChart = lazy(() => import('./components/HeavyChart'));

// Dynamic imports for large libraries
const loadPdfViewer = () => import('react-pdf');
```

### Database Optimization
```prisma
// Prisma index examples
model User {
  id       String   @id @default(cuid())
  email    String   @unique
  username String   @unique

  @@index([email])
  @@index([username])
}

model Post {
  id        String   @id @default(cuid())
  title     String
  createdAt DateTime @default(now())

  @@index([createdAt])
  @@index([title])
}
```

## Deployment Architecture

### Hosting Choices
- **Frontend**: Vercel
- **Backend**: Railway
- **Database**: Railway PostgreSQL
- **Storage**: AWS S3

### CI/CD Pipeline
- **GitHub Actions**: For automated testing and deployment
- **Workflow**:
  1. Push to main branch
  2. Run tests
  3. Build frontend and backend
  4. Deploy to staging
  5. Run integration tests
  6. Deploy to production

### Environment Setup
- **Development**: Local Docker containers
- **Staging**: Separate environment for testing
- **Production**: Live environment with monitoring

### Monitoring Tools
- **Error Tracking**: Sentry
- **Performance Monitoring**: Lighthouse
- **User Analytics**: Google Analytics
- **Uptime Monitoring**: Pingdom

## Implementation Roadmap

### Phase 1: Foundation (Week 1-2)
- [ ] Project setup (frontend, backend, database)
- [ ] Authentication system
- [ ] Basic UI layout
- [ ] Database schema implementation
- [ ] Development environment setup

### Phase 2: Core Features (Week 3-4)
- [ ] Recipe management
- [ ] Community features (ratings, reviews)
- [ ] Collections
- [ ] Search and filter
- [ ] API endpoints for core features
- [ ] Frontend-backend integration

### Phase 3: Enhancement (Week 5-6)
- [ ] User dashboard
- [ ] Advanced features (e.g., meal planning)
- [ ] Admin panel
- [ ] Notifications
- [ ] Email integration

### Phase 4: Quality Assurance (Week 7)
- [ ] Testing (unit, integration, E2E)
- [ ] Bug fixes
- [ ] Performance optimization
- [ ] Security audit
- [ ] Accessibility audit

### Phase 5: Launch Preparation (Week 8)
- [ ] Production setup
- [ ] Deployment
- [ ] Monitoring setup
- [ ] Documentation
- [ ] Marketing materials

## Success Metrics

### Technical Metrics
- Test coverage > 80%
- Zero critical security vulnerabilities
- 99.9% uptime

### User Metrics
- User registration rate > 10% of visitors
- Daily active users (DAU) > 1,000 within 3 months
- User retention rate > 30% after 1 month

### Business Metrics
- Conversion rate to premium > 5%
- Revenue from premium subscriptions > $5,000/month within 6 months
- Customer acquisition cost (CAC) < $10

## Conclusion
This technical blueprint outlines the architecture, technology stack, and implementation plan for RecipeVault. It provides a clear roadmap for developing a scalable, secure, and performant recipe-sharing application.