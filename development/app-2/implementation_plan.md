# RecipeVault Implementation Plan

## Phase 1: Foundation (Week 1-2)

### Step 1: Project Setup

#### Backend Setup
1. **Initialize Node.js Project**
   ```bash
   mkdir backend
   cd backend
   npm init -y
   npm install express @types/express typescript ts-node nodemon prisma @prisma/client bcryptjs jsonwebtoken @types/jsonwebtoken cors @types/cors dotenv
   npm install --save-dev @types/node tsconfig-paths
   ```

2. **Configure TypeScript**
   - Create `tsconfig.json`
   ```json
   {
     "compilerOptions": {
       "target": "ES2020",
       "module": "commonjs",
       "outDir": "./dist",
       "rootDir": "./src",
       "strict": true,
       "esModuleInterop": true,
       "skipLibCheck": true,
       "forceConsistentCasingInFileNames": true,
       "baseUrl": ".",
       "paths": {
         "@/*": ["./src/*"]
       }
     },
     "include": ["src/**/*"],
     "exclude": ["node_modules"]
   }
   ```

3. **Set Up Prisma**
   ```bash
   npx prisma init
   ```
   - Configure `prisma/schema.prisma` with PostgreSQL connection
   ```prisma
   datasource db {
     provider = "postgresql"
     url      = env("DATABASE_URL")
   }
   
   generator client {
     provider = "prisma-client-js"
   }
   ```

4. **Create Basic Express Server**
   - Create `src/index.ts`
   ```typescript
   import express from 'express';
   import cors from 'cors';
   import dotenv from 'dotenv';
   
   dotenv.config();
   
   const app = express();
   const PORT = process.env.PORT || 3001;
   
   app.use(cors());
   app.use(express.json());
   
   app.get('/api/health', (req, res) => {
     res.status(200).json({ status: 'healthy' });
   });
   
   app.listen(PORT, () => {
     console.log(`Server running on port ${PORT}`);
   });
   ```

5. **Set Up Environment Variables**
   - Create `.env`
   ```bash
   NODE_ENV=development
   PORT=3001
   DATABASE_URL=postgresql://user:password@localhost:5432/recipevault
   JWT_SECRET=your-super-secret-jwt-key-change-in-production
   JWT_EXPIRES_IN=15m
   REFRESH_TOKEN_SECRET=your-refresh-token-secret
   REFRESH_TOKEN_EXPIRES_IN=7d
   ```

6. **Add Scripts to `package.json`**
   ```json
   "scripts": {
     "dev": "ts-node src/index.ts",
     "build": "tsc",
     "start": "node dist/index.js",
     "prisma:migrate": "npx prisma migrate dev",
     "prisma:studio": "npx prisma studio",
     "prisma:seed": "npx prisma db seed"
   }
   ```

#### Frontend Setup
1. **Initialize Next.js Project**
   ```bash
   npx create-next-app@latest frontend --typescript --tailwind --eslint
   cd frontend
   ```

2. **Install Additional Dependencies**
   ```bash
   npm install next-auth @types/next-auth axios zod react-hook-form @hookform/resolvers framer-motion lucide-react
   ```

3. **Configure Tailwind**
   - Update `tailwind.config.js`
   ```javascript
   module.exports = {
     content: [
       './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
       './src/components/**/*.{js,ts,jsx,tsx,mdx}',
       './src/app/**/*.{js,ts,jsx,tsx,mdx}',
     ],
     theme: {
       extend: {
         colors: {
           primary: '#4CAF50',
           secondary: '#FFC107',
           accent: '#FF5722',
         },
       },
     },
     plugins: [],
   }
   ```

4. **Set Up Environment Variables**
   - Create `.env.local`
   ```bash
   NEXT_PUBLIC_API_URL=http://localhost:3001/api
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   NEXT_PUBLIC_SITE_NAME=RecipeVault
   ```

5. **Configure Next.js**
   - Update `next.config.js`
   ```javascript
   /** @type {import('next').NextConfig} */
   const nextConfig = {
     reactStrictMode: true,
     images: {
       domains: ['localhost', 'res.cloudinary.com'],
     },
   }
   
   module.exports = nextConfig
   ```

#### Database Setup
1. **Set Up PostgreSQL**
   - Use Docker for local development
   ```bash
   docker run --name recipevault-db -e POSTGRES_USER=user -e POSTGRES_PASSWORD=password -e POSTGRES_DB=recipevault -p 5432:5432 -d postgres
   ```

2. **Run Prisma Migration**
   ```bash
   npx prisma migrate dev --name init
   ```

3. **Open Prisma Studio**
   ```bash
   npx prisma studio
   ```

### Step 2: Authentication System

#### Backend Authentication
1. **Create Auth Service**
   - Create `src/services/auth.service.ts`
   ```typescript
   import { PrismaClient } from '@prisma/client';
   import bcrypt from 'bcryptjs';
   import jwt from 'jsonwebtoken';
   
   const prisma = new PrismaClient();
   
   export const register = async (email: string, username: string, password: string) => {
     const hashedPassword = await bcrypt.hash(password, 10);
     const user = await prisma.user.create({
       data: {
         email,
         username,
         password: hashedPassword,
       },
     });
     return user;
   };
   
   export const login = async (email: string, password: string) => {
     const user = await prisma.user.findUnique({ where: { email } });
     if (!user) throw new Error('Invalid credentials');
     
     const isValid = await bcrypt.compare(password, user.password);
     if (!isValid) throw new Error('Invalid credentials');
     
     const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET!, { expiresIn: process.env.JWT_EXPIRES_IN });
     return { token, user };
   };
   ```

2. **Create Auth Middleware**
   - Create `src/middleware/auth.middleware.ts`
   ```typescript
   import { Request, Response, NextFunction } from 'express';
   import jwt from 'jsonwebtoken';
   
   export const authenticate = (req: Request, res: Response, next: NextFunction) => {
     const token = req.headers.authorization?.split(' ')[1];
     if (!token) return res.status(401).json({ error: 'Unauthorized' });
     
     try {
       const decoded = jwt.verify(token, process.env.JWT_SECRET!);
       req.user = decoded;
       next();
     } catch (error) {
       res.status(401).json({ error: 'Invalid token' });
     }
   };
   ```

3. **Create Auth Routes**
   - Create `src/routes/auth.routes.ts`
   ```typescript
   import express from 'express';
   import { register, login } from '../services/auth.service';
   
   const router = express.Router();
   
   router.post('/register', async (req, res) => {
     try {
       const { email, username, password } = req.body;
       const user = await register(email, username, password);
       res.status(201).json(user);
     } catch (error) {
       res.status(400).json({ error: error.message });
     }
   });
   
   router.post('/login', async (req, res) => {
     try {
       const { email, password } = req.body;
       const { token, user } = await login(email, password);
       res.json({ token, user });
     } catch (error) {
       res.status(400).json({ error: error.message });
     }
   });
   
   export default router;
   ```

4. **Update Server to Use Auth Routes**
   - Update `src/index.ts`
   ```typescript
   import authRoutes from './routes/auth.routes';
   
   app.use('/api/auth', authRoutes);
   ```

#### Frontend Authentication
1. **Set Up NextAuth**
   - Create `src/pages/api/auth/[...nextauth].ts`
   ```typescript
   import NextAuth from 'next-auth';
   import CredentialsProvider from 'next-auth/providers/credentials';
   
   export default NextAuth({
     providers: [
       CredentialsProvider({
         name: 'Credentials',
         credentials: {
           email: { label: 'Email', type: 'email' },
           password: { label: 'Password', type: 'password' },
         },
         async authorize(credentials) {
           const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/login`, {
             method: 'POST',
             headers: { 'Content-Type': 'application/json' },
             body: JSON.stringify(credentials),
           });
           const data = await res.json();
           if (res.ok && data.user) {
             return data.user;
           }
           return null;
         },
       }),
     ],
     callbacks: {
       async jwt({ token, user }) {
         if (user) token.id = user.id;
         return token;
       },
       async session({ session, token }) {
         session.user.id = token.id;
         return session;
       },
     },
     pages: {
       signIn: '/login',
     },
   });
   ```

2. **Create Auth Store**
   - Create `src/store/authStore.ts`
   ```typescript
   import { create } from 'zustand';
   
   interface AuthState {
     user: any;
     token: string;
     isAuthenticated: boolean;
     login: (user: any, token: string) => void;
     logout: () => void;
   }
   
   export const useAuthStore = create<AuthState>((set) => ({
     user: null,
     token: '',
     isAuthenticated: false,
     login: (user, token) => set({ user, token, isAuthenticated: true }),
     logout: () => set({ user: null, token: '', isAuthenticated: false }),
   }));
   ```

3. **Create Login Page**
   - Create `src/app/login/page.tsx`
   ```typescript
   'use client';
   import { useState } from 'react';
   import { signIn } from 'next-auth/react';
   import { useRouter } from 'next/navigation';
   
   export default function Login() {
     const [email, setEmail] = useState('');
     const [password, setPassword] = useState('');
     const [error, setError] = useState('');
     const router = useRouter();
     
     const handleSubmit = async (e: React.FormEvent) => {
       e.preventDefault();
       const result = await signIn('credentials', {
         redirect: false,
         email,
         password,
       });
       if (result?.error) {
         setError(result.error);
       } else {
         router.push('/dashboard');
       }
     };
     
     return (
       <div>
         <h1>Login</h1>
         {error && <p style={{ color: 'red' }}>{error}</p>}
         <form onSubmit={handleSubmit}>
           <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" required />
           <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" required />
           <button type="submit">Login</button>
         </form>
       </div>
     );
   }
   ```

4. **Create Register Page**
   - Create `src/app/register/page.tsx`
   ```typescript
   'use client';
   import { useState } from 'react';
   import { useRouter } from 'next/navigation';
   
   export default function Register() {
     const [email, setEmail] = useState('');
     const [username, setUsername] = useState('');
     const [password, setPassword] = useState('');
     const [error, setError] = useState('');
     const router = useRouter();
     
     const handleSubmit = async (e: React.FormEvent) => {
       e.preventDefault();
       try {
         const res = await fetch('/api/auth/register', {
           method: 'POST',
           headers: { 'Content-Type': 'application/json' },
           body: JSON.stringify({ email, username, password }),
         });
         if (res.ok) {
           router.push('/login');
         } else {
           const data = await res.json();
           setError(data.error);
         }
       } catch (error) {
         setError('An error occurred');
       }
     };
     
     return (
       <div>
         <h1>Register</h1>
         {error && <p style={{ color: 'red' }}>{error}</p>}
         <form onSubmit={handleSubmit}>
           <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" required />
           <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Username" required />
           <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" required />
           <button type="submit">Register</button>
         </form>
       </div>
     );
   }
   ```

### Step 3: Basic UI Layout

#### Create Layout Components
1. **Header Component**
   - Create `src/components/layouts/Header.tsx`
   ```typescript
   'use client';
   import Link from 'next/link';
   import { useSession, signOut } from 'next-auth/react';
   
   export default function Header() {
     const { data: session } = useSession();
     
     return (
       <header>
         <nav>
           <Link href="/">RecipeVault</Link>
           <div>
             {session ? (
               <>
                 <Link href="/dashboard">Dashboard</Link>
                 <button onClick={() => signOut()}>Logout</button>
               </>
             ) : (
               <>
                 <Link href="/login">Login</Link>
                 <Link href="/register">Register</Link>
               </>
             )}
           </div>
         </nav>
       </header>
     );
   }
   ```

2. **Footer Component**
   - Create `src/components/layouts/Footer.tsx`
   ```typescript
   export default function Footer() {
     return (
       <footer>
         <p>&copy; {new Date().getFullYear()} RecipeVault. All rights reserved.</p>
       </footer>
     );
   }
   ```

3. **Root Layout**
   - Update `src/app/layout.tsx`
   ```typescript
   import './globals.css';
   import { Inter } from 'next/font/google';
   import Header from '@/components/layouts/Header';
   import Footer from '@/components/layouts/Footer';
   import { AuthProvider } from '@/providers/AuthProvider';
   
   const inter = Inter({ subsets: ['latin'] });
   
   export default function RootLayout({ children }: { children: React.ReactNode }) {
     return (
       <html lang="en">
         <body className={inter.className}>
           <AuthProvider>
             <Header />
             <main>{children}</main>
             <Footer />
           </AuthProvider>
         </body>
       </html>
     );
   }
   ```

4. **Auth Provider**
   - Create `src/providers/AuthProvider.tsx`
   ```typescript
   'use client';
   import { SessionProvider } from 'next-auth/react';
   
   export function AuthProvider({ children }: { children: React.ReactNode }) {
     return <SessionProvider>{children}</SessionProvider>;
   }
   ```

#### Create Homepage
- Update `src/app/page.tsx`
```typescript
import Link from 'next/link';

export default function Home() {
  return (
    <div>
      <h1>Welcome to RecipeVault</h1>
      <p>Organize, discover, and share your favorite recipes.</p>
      <Link href="/recipes">Browse Recipes</Link>
    </div>
  );
}
```

## Phase 2: Core Features (Week 3-4)

### Step 1: Recipe Management

#### Backend Recipe Implementation
1. **Create Recipe Service**
   - Create `src/services/recipe.service.ts`
   ```typescript
   import { PrismaClient } from '@prisma/client';
   
   const prisma = new PrismaClient();
   
   export const createRecipe = async (userId: string, recipeData: any) => {
     const recipe = await prisma.recipe.create({
       data: { ...recipeData, userId },
     });
     return recipe;
   };
   
   export const getRecipes = async () => {
     const recipes = await prisma.recipe.findMany({
       include: { user: true, ratings: true },
     });
     return recipes;
   };
   
   export const getRecipeById = async (id: string) => {
     const recipe = await prisma.recipe.findUnique({
       where: { id },
       include: { user: true, ratings: true, reviews: true },
     });
     return recipe;
   };
   
   export const updateRecipe = async (id: string, recipeData: any) => {
     const recipe = await prisma.recipe.update({
       where: { id },
       data: recipeData,
     });
     return recipe;
   };
   
   export const deleteRecipe = async (id: string) => {
     const recipe = await prisma.recipe.delete({
       where: { id },
     });
     return recipe;
   };
   ```

2. **Create Recipe Routes**
   - Create `src/routes/recipe.routes.ts`
   ```typescript
   import express from 'express';
   import { authenticate } from '../middleware/auth.middleware';
   import { createRecipe, getRecipes, getRecipeById, updateRecipe, deleteRecipe } from '../services/recipe.service';
   
   const router = express.Router();
   
   router.get('/', async (req, res) => {
     try {
       const recipes = await getRecipes();
       res.json(recipes);
     } catch (error) {
       res.status(500).json({ error: error.message });
     }
   });
   
   router.get('/:id', async (req, res) => {
     try {
       const recipe = await getRecipeById(req.params.id);
       if (!recipe) return res.status(404).json({ error: 'Recipe not found' });
       res.json(recipe);
     } catch (error) {
       res.status(500).json({ error: error.message });
     }
   });
   
   router.post('/', authenticate, async (req, res) => {
     try {
       const recipe = await createRecipe(req.user.id, req.body);
       res.status(201).json(recipe);
     } catch (error) {
       res.status(400).json({ error: error.message });
     }
   });
   
   router.put('/:id', authenticate, async (req, res) => {
     try {
       const recipe = await updateRecipe(req.params.id, req.body);
       res.json(recipe);
     } catch (error) {
       res.status(400).json({ error: error.message });
     }
   });
   
   router.delete('/:id', authenticate, async (req, res) => {
     try {
       await deleteRecipe(req.params.id);
       res.status(204).end();
     } catch (error) {
       res.status(400).json({ error: error.message });
     }
   });
   
   export default router;
   ```

3. **Update Server to Use Recipe Routes**
   - Update `src/index.ts`
   ```typescript
   import recipeRoutes from './routes/recipe.routes';
   
   app.use('/api/recipes', recipeRoutes);
   ```

#### Frontend Recipe Implementation
1. **Create Recipe Store**
   - Create `src/store/recipeStore.ts`
   ```typescript
   import { create } from 'zustand';
   
   interface RecipeState {
     recipes: any[];
     loading: boolean;
     error: string;
     fetchRecipes: () => Promise<void>;
     createRecipe: (recipeData: any) => Promise<void>;
   }
   
   export const useRecipeStore = create<RecipeState>((set) => ({
     recipes: [],
     loading: false,
     error: '',
     fetchRecipes: async () => {
       set({ loading: true });
       try {
         const res = await fetch('/api/recipes');
         const data = await res.json();
         set({ recipes: data, loading: false });
       } catch (error) {
         set({ error: 'Failed to fetch recipes', loading: false });
       }
     },
     createRecipe: async (recipeData) => {
       set({ loading: true });
       try {
         const res = await fetch('/api/recipes', {
           method: 'POST',
           headers: { 'Content-Type': 'application/json' },
           body: JSON.stringify(recipeData),
         });
         const data = await res.json();
         set((state) => ({ recipes: [...state.recipes, data], loading: false }));
       } catch (error) {
         set({ error: 'Failed to create recipe', loading: false });
       }
     },
   }));
   ```

2. **Create Recipe Listing Page**
   - Create `src/app/recipes/page.tsx`
   ```typescript
   'use client';
   import { useEffect } from 'react';
   import { useRecipeStore } from '@/store/recipeStore';
   import Link from 'next/link';
   
   export default function Recipes() {
     const { recipes, loading, error, fetchRecipes } = useRecipeStore();
     
     useEffect(() => {
       fetchRecipes();
     }, [fetchRecipes]);
     
     if (loading) return <div>Loading...</div>;
     if (error) return <div>{error}</div>;
     
     return (
       <div>
         <h1>Recipes</h1>
         <Link href="/recipes/create">Create Recipe</Link>
         <div>
           {recipes.map((recipe) => (
             <div key={recipe.id}>
               <h2>{recipe.title}</h2>
               <p>{recipe.description}</p>
               <Link href={`/recipes/${recipe.id}`}>View Recipe</Link>
             </div>
           ))}
         </div>
       </div>
     );
   }
   ```

3. **Create Recipe Detail Page**
   - Create `src/app/recipes/[id]/page.tsx`
   ```typescript
   'use client';
   import { useEffect, useState } from 'react';
   import { useParams } from 'next/navigation';
   
   export default function RecipeDetail() {
     const { id } = useParams();
     const [recipe, setRecipe] = useState(null);
     const [loading, setLoading] = useState(true);
     const [error, setError] = useState('');
     
     useEffect(() => {
       const fetchRecipe = async () => {
         try {
           const res = await fetch(`/api/recipes/${id}`);
           const data = await res.json();
           setRecipe(data);
           setLoading(false);
         } catch (error) {
           setError('Failed to fetch recipe');
           setLoading(false);
         }
       };
       fetchRecipe();
     }, [id]);
     
     if (loading) return <div>Loading...</div>;
     if (error) return <div>{error}</div>;
     if (!recipe) return <div>Recipe not found</div>;
     
     return (
       <div>
         <h1>{recipe.title}</h1>
         <p>{recipe.description}</p>
         <h2>Ingredients</h2>
         <ul>
           {recipe.ingredients.map((ingredient, index) => (
             <li key={index}>{ingredient}</li>
           ))}
         </ul>
         <h2>Instructions</h2>
         <ol>
           {recipe.instructions.map((instruction, index) => (
             <li key={index}>{instruction}</li>
           ))}
         </ol>
       </div>
     );
   }
   ```

4. **Create Recipe Creation Page**
   - Create `src/app/recipes/create/page.tsx`
   ```typescript
   'use client';
   import { useState } from 'react';
   import { useRouter } from 'next/navigation';
   import { useRecipeStore } from '@/store/recipeStore';
   
   export default function CreateRecipe() {
     const [title, setTitle] = useState('');
     const [description, setDescription] = useState('');
     const [ingredients, setIngredients] = useState(['']);
     const [instructions, setInstructions] = useState(['']);
     const router = useRouter();
     const { createRecipe } = useRecipeStore();
     
     const handleSubmit = async (e: React.FormEvent) => {
       e.preventDefault();
       await createRecipe({ title, description, ingredients, instructions });
       router.push('/recipes');
     };
     
     const addIngredient = () => setIngredients([...ingredients, '']);
     const addInstruction = () => setInstructions([...instructions, '']);
     
     return (
       <div>
         <h1>Create Recipe</h1>
         <form onSubmit={handleSubmit}>
           <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" required />
           <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description" />
           <h2>Ingredients</h2>
           {ingredients.map((ingredient, index) => (
             <input key={index} type="text" value={ingredient} onChange={(e) => {
               const newIngredients = [...ingredients];
               newIngredients[index] = e.target.value;
               setIngredients(newIngredients);
             }} placeholder="Ingredient" required />
           ))}
           <button type="button" onClick={addIngredient}>Add Ingredient</button>
           <h2>Instructions</h2>
           {instructions.map((instruction, index) => (
             <textarea key={index} value={instruction} onChange={(e) => {
               const newInstructions = [...instructions];
               newInstructions[index] = e.target.value;
               setInstructions(newInstructions);
             }} placeholder="Instruction" required />
           ))}
           <button type="button" onClick={addInstruction}>Add Instruction</button>
           <button type="submit">Create Recipe</button>
         </form>
       </div>
     );
   }
   ```

### Step 2: Community Features (Ratings and Reviews)

#### Backend Ratings Implementation
1. **Create Rating Service**
   - Create `src/services/rating.service.ts`
   ```typescript
   import { PrismaClient } from '@prisma/client';
   
   const prisma = new PrismaClient();
   
   export const rateRecipe = async (userId: string, recipeId: string, score: number) => {
     const rating = await prisma.rating.upsert({
       where: { userId_recipeId: { userId, recipeId } },
       create: { userId, recipeId, score },
       update: { score },
     });
     return rating;
   };
   
   export const getRecipeRatings = async (recipeId: string) => {
     const ratings = await prisma.rating.findMany({
       where: { recipeId },
       include: { user: true },
     });
     return ratings;
   };
   ```

2. **Create Rating Routes**
   - Create `src/routes/rating.routes.ts`
   ```typescript
   import express from 'express';
   import { authenticate } from '../middleware/auth.middleware';
   import { rateRecipe, getRecipeRatings } from '../services/rating.service';
   
   const router = express.Router();
   
   router.post('/', authenticate, async (req, res) => {
     try {
       const { recipeId, score } = req.body;
       const rating = await rateRecipe(req.user.id, recipeId, score);
       res.status(201).json(rating);
     } catch (error) {
       res.status(400).json({ error: error.message });
     }
   });
   
   router.get('/recipe/:recipeId', async (req, res) => {
     try {
       const ratings = await getRecipeRatings(req.params.recipeId);
       res.json(ratings);
     } catch (error) {
       res.status(500).json({ error: error.message });
     }
   });
   
   export default router;
   ```

3. **Update Server to Use Rating Routes**
   - Update `src/index.ts`
   ```typescript
   import ratingRoutes from './routes/rating.routes';
   
   app.use('/api/ratings', ratingRoutes);
   ```

#### Frontend Ratings Implementation
1. **Create Rating Component**
   - Create `src/components/recipes/Rating.tsx`
   ```typescript
   'use client';
   import { useState } from 'react';
   import { Star } from 'lucide-react';
   
   export default function Rating({ recipeId, initialRating, onRate }) {
     const [rating, setRating] = useState(initialRating || 0);
     const [hover, setHover] = useState(0);
     
     const handleRate = async (score) => {
       try {
         const res = await fetch('/api/ratings', {
           method: 'POST',
           headers: { 'Content-Type': 'application/json' },
           body: JSON.stringify({ recipeId, score }),
         });
         const data = await res.json();
         setRating(score);
         if (onRate) onRate(score);
       } catch (error) {
         console.error('Failed to rate recipe');
       }
     };
     
     return (
       <div>
         {[1, 2, 3, 4, 5].map((star) => (
           <Star
             key={star}
             onClick={() => handleRate(star)}
             onMouseEnter={() => setHover(star)}
             onMouseLeave={() => setHover(0)}
             fill={star <= (hover || rating) ? 'currentColor' : 'none'}
           />
         ))}
       </div>
     );
   }
   ```

2. **Update Recipe Detail Page to Include Ratings**
   - Update `src/app/recipes/[id]/page.tsx`
   ```typescript
   // Add to the RecipeDetail component
   <Rating recipeId={recipe.id} initialRating={recipe.ratings[0]?.score} />
   ```

#### Backend Reviews Implementation
1. **Create Review Service**
   - Create `src/services/review.service.ts`
   ```typescript
   import { PrismaClient } from '@prisma/client';
   
   const prisma = new PrismaClient();
   
   export const createReview = async (userId: string, recipeId: string, content: string) => {
     const review = await prisma.review.create({
       data: { userId, recipeId, content },
     });
     return review;
   };
   
   export const getRecipeReviews = async (recipeId: string) => {
     const reviews = await prisma.review.findMany({
       where: { recipeId },
       include: { user: true },
     });
     return reviews;
   };
   ```

2. **Create Review Routes**
   - Create `src/routes/review.routes.ts`
   ```typescript
   import express from 'express';
   import { authenticate } from '../middleware/auth.middleware';
   import { createReview, getRecipeReviews } from '../services/review.service';
   
   const router = express.Router();
   
   router.post('/', authenticate, async (req, res) => {
     try {
       const { recipeId, content } = req.body;
       const review = await createReview(req.user.id, recipeId, content);
       res.status(201).json(review);
     } catch (error) {
       res.status(400).json({ error: error.message });
     }
   });
   
   router.get('/recipe/:recipeId', async (req, res) => {
     try {
       const reviews = await getRecipeReviews(req.params.recipeId);
       res.json(reviews);
     } catch (error) {
       res.status(500).json({ error: error.message });
     }
   });
   
   export default router;
   ```

3. **Update Server to Use Review Routes**
   - Update `src/index.ts`
   ```typescript
   import reviewRoutes from './routes/review.routes';
   
   app.use('/api/reviews', reviewRoutes);
   ```

#### Frontend Reviews Implementation
1. **Create Review Component**
   - Create `src/components/recipes/Review.tsx`
   ```typescript
   'use client';
   import { useState } from 'react';
   
   export default function Review({ recipeId, reviews, onReview }) {
     const [content, setContent] = useState('');
     
     const handleSubmit = async (e) => {
       e.preventDefault();
       try {
         const res = await fetch('/api/reviews', {
           method: 'POST',
           headers: { 'Content-Type': 'application/json' },
           body: JSON.stringify({ recipeId, content }),
         });
         const data = await res.json();
         setContent('');
         if (onReview) onReview(data);
       } catch (error) {
         console.error('Failed to add review');
       }
     };
     
     return (
       <div>
         <h2>Reviews</h2>
         {reviews.map((review) => (
           <div key={review.id}>
             <p>{review.content}</p>
             <small>By {review.user.username}</small>
           </div>
         ))}
         <form onSubmit={handleSubmit}>
           <textarea value={content} onChange={(e) => setContent(e.target.value)} placeholder="Add a review" required />
           <button type="submit">Submit Review</button>
         </form>
       </div>
     );
   }
   ```

2. **Update Recipe Detail Page to Include Reviews**
   - Update `src/app/recipes/[id]/page.tsx`
   ```typescript
   // Add to the RecipeDetail component
   <Review recipeId={recipe.id} reviews={recipe.reviews} />
   ```

### Step 3: Collections

#### Backend Collections Implementation
1. **Create Collection Service**
   - Create `src/services/collection.service.ts`
   ```typescript
   import { PrismaClient } from '@prisma/client';
   
   const prisma = new PrismaClient();
   
   export const createCollection = async (userId: string, name: string, description: string, isPublic: boolean) => {
     const collection = await prisma.collection.create({
       data: { userId, name, description, isPublic },
     });
     return collection;
   };
   
   export const getCollections = async (userId: string) => {
     const collections = await prisma.collection.findMany({
       where: { userId },
       include: { recipes: true },
     });
     return collections;
   };
   
   export const addRecipeToCollection = async (collectionId: string, recipeId: string) => {
     const collectionRecipe = await prisma.collectionRecipe.create({
       data: { collectionId, recipeId },
     });
     return collectionRecipe;
   };
   ```

2. **Create Collection Routes**
   - Create `src/routes/collection.routes.ts`
   ```typescript
   import express from 'express';
   import { authenticate } from '../middleware/auth.middleware';
   import { createCollection, getCollections, addRecipeToCollection } from '../services/collection.service';
   
   const router = express.Router();
   
   router.post('/', authenticate, async (req, res) => {
     try {
       const { name, description, isPublic } = req.body;
       const collection = await createCollection(req.user.id, name, description, isPublic);
       res.status(201).json(collection);
     } catch (error) {
       res.status(400).json({ error: error.message });
     }
   });
   
   router.get('/', authenticate, async (req, res) => {
     try {
       const collections = await getCollections(req.user.id);
       res.json(collections);
     } catch (error) {
       res.status(500).json({ error: error.message });
     }
   });
   
   router.post('/:id/recipes', authenticate, async (req, res) => {
     try {
       const { recipeId } = req.body;
       const collectionRecipe = await addRecipeToCollection(req.params.id, recipeId);
       res.status(201).json(collectionRecipe);
     } catch (error) {
       res.status(400).json({ error: error.message });
     }
   });
   
   export default router;
   ```

3. **Update Server to Use Collection Routes**
   - Update `src/index.ts`
   ```typescript
   import collectionRoutes from './routes/collection.routes';
   
   app.use('/api/collections', collectionRoutes);
   ```

#### Frontend Collections Implementation
1. **Create Collection Store**
   - Create `src/store/collectionStore.ts`
   ```typescript
   import { create } from 'zustand';
   
   interface CollectionState {
     collections: any[];
     loading: boolean;
     error: string;
     fetchCollections: () => Promise<void>;
     createCollection: (collectionData: any) => Promise<void>;
   }
   
   export const useCollectionStore = create<CollectionState>((set) => ({
     collections: [],
     loading: false,
     error: '',
     fetchCollections: async () => {
       set({ loading: true });
       try {
         const res = await fetch('/api/collections');
         const data = await res.json();
         set({ collections: data, loading: false });
       } catch (error) {
         set({ error: 'Failed to fetch collections', loading: false });
       }
     },
     createCollection: async (collectionData) => {
       set({ loading: true });
       try {
         const res = await fetch('/api/collections', {
           method: 'POST',
           headers: { 'Content-Type': 'application/json' },
           body: JSON.stringify(collectionData),
         });
         const data = await res.json();
         set((state) => ({ collections: [...state.collections, data], loading: false }));
       } catch (error) {
         set({ error: 'Failed to create collection', loading: false });
       }
     },
   }));
   ```

2. **Create Collections Page**
   - Create `src/app/collections/page.tsx`
   ```typescript
   'use client';
   import { useEffect } from 'react';
   import { useCollectionStore } from '@/store/collectionStore';
   import Link from 'next/link';
   
   export default function Collections() {
     const { collections, loading, error, fetchCollections } = useCollectionStore();
     
     useEffect(() => {
       fetchCollections();
     }, [fetchCollections]);
     
     if (loading) return <div>Loading...</div>;
     if (error) return <div>{error}</div>;
     
     return (
       <div>
         <h1>Collections</h1>
         <Link href="/collections/create">Create Collection</Link>
         <div>
           {collections.map((collection) => (
             <div key={collection.id}>
               <h2>{collection.name}</h2>
               <p>{collection.description}</p>
               <Link href={`/collections/${collection.id}`}>View Collection</Link>
             </div>
           ))}
         </div>
       </div>
     );
   }
   ```

3. **Create Collection Creation Page**
   - Create `src/app/collections/create/page.tsx`
   ```typescript
   'use client';
   import { useState } from 'react';
   import { useRouter } from 'next/navigation';
   import { useCollectionStore } from '@/store/collectionStore';
   
   export default function CreateCollection() {
     const [name, setName] = useState('');
     const [description, setDescription] = useState('');
     const [isPublic, setIsPublic] = useState(false);
     const router = useRouter();
     const { createCollection } = useCollectionStore();
     
     const handleSubmit = async (e: React.FormEvent) => {
       e.preventDefault();
       await createCollection({ name, description, isPublic });
       router.push('/collections');
     };
     
     return (
       <div>
         <h1>Create Collection</h1>
         <form onSubmit={handleSubmit}>
           <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" required />
           <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description" />
           <label>
             <input type="checkbox" checked={isPublic} onChange={(e) => setIsPublic(e.target.checked)} />
             Public
           </label>
           <button type="submit">Create Collection</button>
         </form>
       </div>
     );
   }
   ```

### Step 4: Search and Filter

#### Backend Search Implementation
1. **Update Recipe Service to Include Search**
   - Update `src/services/recipe.service.ts`
   ```typescript
   export const searchRecipes = async (query: string) => {
     const recipes = await prisma.recipe.findMany({
       where: {
         OR: [
           { title: { contains: query, mode: 'insensitive' } },
           { description: { contains: query, mode: 'insensitive' } },
         ],
       },
       include: { user: true, ratings: true },
     });
     return recipes;
   };
   ```

2. **Update Recipe Routes to Include Search**
   - Update `src/routes/recipe.routes.ts`
   ```typescript
   router.get('/search', async (req, res) => {
     try {
       const query = req.query.q as string;
       const recipes = await searchRecipes(query);
       res.json(recipes);
     } catch (error) {
       res.status(500).json({ error: error.message });
     }
   });
   ```

#### Frontend Search Implementation
1. **Create Search Page**
   - Create `src/app/search/page.tsx`
   ```typescript
   'use client';
   import { useState, useEffect } from 'react';
   import { useRouter } from 'next/navigation';
   
   export default function Search() {
     const [query, setQuery] = useState('');
     const [results, setResults] = useState([]);
     const [loading, setLoading] = useState(false);
     const router = useRouter();
     
     useEffect(() => {
       const searchParams = new URLSearchParams(window.location.search);
       const q = searchParams.get('q');
       if (q) {
         setQuery(q);
         fetchResults(q);
       }
     }, []);
     
     const fetchResults = async (searchQuery) => {
       setLoading(true);
       try {
         const res = await fetch(`/api/recipes/search?q=${searchQuery}`);
         const data = await res.json();
         setResults(data);
       } catch (error) {
         console.error('Failed to fetch search results');
       } finally {
         setLoading(false);
       }
     };
     
     const handleSearch = (e) => {
       e.preventDefault();
       router.push(`/search?q=${query}`);
       fetchResults(query);
     };
     
     return (
       <div>
         <h1>Search Recipes</h1>
         <form onSubmit={handleSearch}>
           <input type="text" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search recipes" />
           <button type="submit">Search</button>
         </form>
         {loading && <div>Loading...</div>}
         <div>
           {results.map((recipe) => (
             <div key={recipe.id}>
               <h2>{recipe.title}</h2>
               <p>{recipe.description}</p>
             </div>
           ))}
         </div>
       </div>
     );
   }
   ```

## Phase 3: Enhancement (Week 5-6)

### Step 1: User Dashboard

#### Create Dashboard Page
- Create `src/app/dashboard/page.tsx`
```typescript
'use client';
import { useEffect } from 'react';
import { useRecipeStore } from '@/store/recipeStore';
import { useCollectionStore } from '@/store/collectionStore';
import Link from 'next/link';

export default function Dashboard() {
  const { recipes, fetchRecipes } = useRecipeStore();
  const { collections, fetchCollections } = useCollectionStore();
  
  useEffect(() => {
    fetchRecipes();
    fetchCollections();
  }, [fetchRecipes, fetchCollections]);
  
  return (
    <div>
      <h1>Dashboard</h1>
      <div>
        <h2>Your Recipes</h2>
        <Link href="/recipes/create">Create Recipe</Link>
        <div>
          {recipes.map((recipe) => (
            <div key={recipe.id}>
              <h3>{recipe.title}</h3>
              <Link href={`/recipes/${recipe.id}`}>View</Link>
            </div>
          ))}
        </div>
      </div>
      <div>
        <h2>Your Collections</h2>
        <Link href="/collections/create">Create Collection</Link>
        <div>
          {collections.map((collection) => (
            <div key={collection.id}>
              <h3>{collection.name}</h3>
              <Link href={`/collections/${collection.id}`}>View</Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
```

### Step 2: Advanced Features (Meal Planning)

#### Backend Meal Planning Implementation
1. **Create Meal Plan Service**
   - Create `src/services/mealPlan.service.ts`
   ```typescript
   import { PrismaClient } from '@prisma/client';
   
   const prisma = new PrismaClient();
   
   export const createMealPlan = async (userId: string, name: string) => {
     const mealPlan = await prisma.mealPlan.create({
       data: { userId, name },
     });
     return mealPlan;
   };
   
   export const addRecipeToMealPlan = async (mealPlanId: string, recipeId: string, day: string) => {
     const mealPlanRecipe = await prisma.mealPlanRecipe.create({
       data: { mealPlanId, recipeId, day },
     });
     return mealPlanRecipe;
   };
   
   export const generateShoppingList = async (mealPlanId: string) => {
     const mealPlanRecipes = await prisma.mealPlanRecipe.findMany({
       where: { mealPlanId },
       include: { recipe: true },
     });
     
     const shoppingList = [];
     mealPlanRecipes.forEach((mealPlanRecipe) => {
       mealPlanRecipe.recipe.ingredients.forEach((ingredient) => {
         const existingItem = shoppingList.find((item) => item.name === ingredient);
         if (existingItem) {
           existingItem.quantity += 1;
         } else {
           shoppingList.push({ name: ingredient, quantity: 1 });
         }
       });
     });
     
     return shoppingList;
   };
   ```

2. **Create Meal Plan Routes**
   - Create `src/routes/mealPlan.routes.ts`
   ```typescript
   import express from 'express';
   import { authenticate } from '../middleware/auth.middleware';
   import { createMealPlan, addRecipeToMealPlan, generateShoppingList } from '../services/mealPlan.service';
   
   const router = express.Router();
   
   router.post('/', authenticate, async (req, res) => {
     try {
       const { name } = req.body;
       const mealPlan = await createMealPlan(req.user.id, name);
       res.status(201).json(mealPlan);
     } catch (error) {
       res.status(400).json({ error: error.message });
     }
   });
   
   router.post('/:id/recipes', authenticate, async (req, res) => {
     try {
       const { recipeId, day } = req.body;
       const mealPlanRecipe = await addRecipeToMealPlan(req.params.id, recipeId, day);
       res.status(201).json(mealPlanRecipe);
     } catch (error) {
       res.status(400).json({ error: error.message });
     }
   });
   
   router.get('/:id/shopping-list', authenticate, async (req, res) => {
     try {
       const shoppingList = await generateShoppingList(req.params.id);
       res.json(shoppingList);
     } catch (error) {
       res.status(500).json({ error: error.message });
     }
   });
   
   export default router;
   ```

3. **Update Server to Use Meal Plan Routes**
   - Update `src/index.ts`
   ```typescript
   import mealPlanRoutes from './routes/mealPlan.routes';
   
   app.use('/api/meal-plans', mealPlanRoutes);
   ```

#### Frontend Meal Planning Implementation
1. **Create Meal Plan Store**
   - Create `src/store/mealPlanStore.ts`
   ```typescript
   import { create } from 'zustand';
   
   interface MealPlanState {
     mealPlans: any[];
     loading: boolean;
     error: string;
     fetchMealPlans: () => Promise<void>;
     createMealPlan: (mealPlanData: any) => Promise<void>;
   }
   
   export const useMealPlanStore = create<MealPlanState>((set) => ({
     mealPlans: [],
     loading: false,
     error: '',
     fetchMealPlans: async () => {
       set({ loading: true });
       try {
         const res = await fetch('/api/meal-plans');
         const data = await res.json();
         set({ mealPlans: data, loading: false });
       } catch (error) {
         set({ error: 'Failed to fetch meal plans', loading: false });
       }
     },
     createMealPlan: async (mealPlanData) => {
       set({ loading: true });
       try {
         const res = await fetch('/api/meal-plans', {
           method: 'POST',
           headers: { 'Content-Type': 'application/json' },
           body: JSON.stringify(mealPlanData),
         });
         const data = await res.json();
         set((state) => ({ mealPlans: [...state.mealPlans, data], loading: false }));
       } catch (error) {
         set({ error: 'Failed to create meal plan', loading: false });
       }
     },
   }));
   ```

2. **Create Meal Planning Page**
   - Create `src/app/meal-plans/page.tsx`
   ```typescript
   'use client';
   import { useEffect, useState } from 'react';
   import { useMealPlanStore } from '@/store/mealPlanStore';
   import { useRecipeStore } from '@/store/recipeStore';
   import Link from 'next/link';
   
   export default function MealPlans() {
     const { mealPlans, loading, error, fetchMealPlans } = useMealPlanStore();
     const { recipes, fetchRecipes } = useRecipeStore();
     const [selectedMealPlan, setSelectedMealPlan] = useState(null);
     const [shoppingList, setShoppingList] = useState([]);
     
     useEffect(() => {
       fetchMealPlans();
       fetchRecipes();
     }, [fetchMealPlans, fetchRecipes]);
     
     const generateShoppingList = async (mealPlanId) => {
       try {
         const res = await fetch(`/api/meal-plans/${mealPlanId}/shopping-list`);
         const data = await res.json();
         setShoppingList(data);
       } catch (error) {
         console.error('Failed to generate shopping list');
       }
     };
     
     if (loading) return <div>Loading...</div>;
     if (error) return <div>{error}</div>;
     
     return (
       <div>
         <h1>Meal Plans</h1>
         <Link href="/meal-plans/create">Create Meal Plan</Link>
         <div>
           {mealPlans.map((mealPlan) => (
             <div key={mealPlan.id}>
               <h2>{mealPlan.name}</h2>
               <button onClick={() => {
                 setSelectedMealPlan(mealPlan);
                 generateShoppingList(mealPlan.id);
               }}>Generate Shopping List</button>
             </div>
           ))}
         </div>
         {selectedMealPlan && (
           <div>
             <h2>Shopping List for {selectedMealPlan.name}</h2>
             <ul>
               {shoppingList.map((item, index) => (
                 <li key={index}>{item.name} - {item.quantity}</li>
               ))}
             </ul>
           </div>
         )}
       </div>
     );
   }
   ```

3. **Create Meal Plan Creation Page**
   - Create `src/app/meal-plans/create/page.tsx`
   ```typescript
   'use client';
   import { useState } from 'react';
   import { useRouter } from 'next/navigation';
   import { useMealPlanStore } from '@/store/mealPlanStore';
   
   export default function CreateMealPlan() {
     const [name, setName] = useState('');
     const router = useRouter();
     const { createMealPlan } = useMealPlanStore();
     
     const handleSubmit = async (e: React.FormEvent) => {
       e.preventDefault();
       await createMealPlan({ name });
       router.push('/meal-plans');
     };
     
     return (
       <div>
         <h1>Create Meal Plan</h1>
         <form onSubmit={handleSubmit}>
           <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" required />
           <button type="submit">Create Meal Plan</button>
         </form>
       </div>
     );
   }
   ```

### Step 3: Admin Panel

#### Backend Admin Implementation
1. **Create Admin Middleware**
   - Create `src/middleware/admin.middleware.ts`
   ```typescript
   import { Request, Response, NextFunction } from 'express';
   
   export const requireAdmin = (req: Request, res: Response, next: NextFunction) => {
     if (req.user.role !== 'ADMIN') {
       return res.status(403).json({ error: 'Admin access required' });
     }
     next();
   };
   ```

2. **Create Admin Routes**
   - Create `src/routes/admin.routes.ts`
   ```typescript
   import express from 'express';
   import { authenticate } from '../middleware/auth.middleware';
   import { requireAdmin } from '../middleware/admin.middleware';
   import { PrismaClient } from '@prisma/client';
   
   const router = express.Router();
   const prisma = new PrismaClient();
   
   router.get('/users', authenticate, requireAdmin, async (req, res) => {
     try {
       const users = await prisma.user.findMany();
       res.json(users);
     } catch (error) {
       res.status(500).json({ error: error.message });
     }
   });
   
   router.get('/recipes', authenticate, requireAdmin, async (req, res) => {
     try {
       const recipes = await prisma.recipe.findMany({
         include: { user: true },
       });
       res.json(recipes);
     } catch (error) {
       res.status(500).json({ error: error.message });
     }
   });
   
   export default router;
   ```

3. **Update Server to Use Admin Routes**
   - Update `src/index.ts`
   ```typescript
   import adminRoutes from './routes/admin.routes';
   
   app.use('/api/admin', adminRoutes);
   ```

#### Frontend Admin Implementation
1. **Create Admin Dashboard Page**
   - Create `src/app/admin/page.tsx`
   ```typescript
   'use client';
   import { useEffect, useState } from 'react';
   
   export default function AdminDashboard() {
     const [users, setUsers] = useState([]);
     const [recipes, setRecipes] = useState([]);
     const [loading, setLoading] = useState(true);
     
     useEffect(() => {
       const fetchData = async () => {
         try {
           const usersRes = await fetch('/api/admin/users');
           const usersData = await usersRes.json();
           setUsers(usersData);
           
           const recipesRes = await fetch('/api/admin/recipes');
           const recipesData = await recipesRes.json();
           setRecipes(recipesData);
           
           setLoading(false);
         } catch (error) {
           console.error('Failed to fetch admin data');
           setLoading(false);
         }
       };
       fetchData();
     }, []);
     
     if (loading) return <div>Loading...</div>;
     
     return (
       <div>
         <h1>Admin Dashboard</h1>
         <div>
           <h2>Users</h2>
           <ul>
             {users.map((user) => (
               <li key={user.id}>{user.email} - {user.role}</li>
             ))}
           </ul>
         </div>
         <div>
           <h2>Recipes</h2>
           <ul>
             {recipes.map((recipe) => (
               <li key={recipe.id}>{recipe.title} by {recipe.user.email}</li>
             ))}
           </ul>
         </div>
       </div>
     );
   }
   ```

### Step 4: Notifications

#### Backend Notifications Implementation
1. **Create Notification Service**
   - Create `src/services/notification.service.ts`
   ```typescript
   import { PrismaClient } from '@prisma/client';
   
   const prisma = new PrismaClient();
   
   export const createNotification = async (userId: string, message: string) => {
     const notification = await prisma.notification.create({
       data: { userId, message },
     });
     return notification;
   };
   
   export const getUserNotifications = async (userId: string) => {
     const notifications = await prisma.notification.findMany({
       where: { userId },
       orderBy: { createdAt: 'desc' },
     });
     return notifications;
   };
   ```

2. **Create Notification Routes**
   - Create `src/routes/notification.routes.ts`
   ```typescript
   import express from 'express';
   import { authenticate } from '../middleware/auth.middleware';
   import { getUserNotifications } from '../services/notification.service';
   
   const router = express.Router();
   
   router.get('/', authenticate, async (req, res) => {
     try {
       const notifications = await getUserNotifications(req.user.id);
       res.json(notifications);
     } catch (error) {
       res.status(500).json({ error: error.message });
     }
   });
   
   export default router;
   ```

3. **Update Server to Use Notification Routes**
   - Update `src/index.ts`
   ```typescript
   import notificationRoutes from './routes/notification.routes';
   
   app.use('/api/notifications', notificationRoutes);
   ```

#### Frontend Notifications Implementation
1. **Create Notification Store**
   - Create `src/store/notificationStore.ts`
   ```typescript
   import { create } from 'zustand';
   
   interface NotificationState {
     notifications: any[];
     loading: boolean;
     error: string;
     fetchNotifications: () => Promise<void>;
   }
   
   export const useNotificationStore = create<NotificationState>((set) => ({
     notifications: [],
     loading: false,
     error: '',
     fetchNotifications: async () => {
       set({ loading: true });
       try {
         const res = await fetch('/api/notifications');
         const data = await res.json();
         set({ notifications: data, loading: false });
       } catch (error) {
         set({ error: 'Failed to fetch notifications', loading: false });
       }
     },
   }));
   ```

2. **Create Notification Component**
   - Create `src/components/layouts/Notification.tsx`
   ```typescript
   'use client';
   import { useEffect } from 'react';
   import { useNotificationStore } from '@/store/notificationStore';
   import { Bell } from 'lucide-react';
   
   export default function Notification() {
     const { notifications, fetchNotifications } = useNotificationStore();
     
     useEffect(() => {
       fetchNotifications();
     }, [fetchNotifications]);
     
     return (
       <div>
         <Bell />
         {notifications.length > 0 && (
           <div>
             {notifications.map((notification) => (
               <div key={notification.id}>{notification.message}</div>
             ))}
           </div>
         )}
       </div>
     );
   }
   ```

3. **Add Notification to Header**
   - Update `src/components/layouts/Header.tsx`
   ```typescript
   import Notification from './Notification';
   
   // Add to the header
   <Notification />
   ```

### Step 5: Email Integration

#### Backend Email Implementation
1. **Create Email Service**
   - Create `src/services/email.service.ts`
   ```typescript
   import nodemailer from 'nodemailer';
   
   const transporter = nodemailer.createTransport({
     service: 'gmail',
     auth: {
       user: process.env.SMTP_USER,
       pass: process.env.SMTP_PASSWORD,
     },
   });
   
   export const sendEmail = async (to: string, subject: string, text: string) => {
     const mailOptions = {
       from: process.env.FROM_EMAIL,
       to,
       subject,
       text,
     };
     
     await transporter.sendMail(mailOptions);
   };
   ```

2. **Update Auth Service to Send Welcome Email**
   - Update `src/services/auth.service.ts`
   ```typescript
   import { sendEmail } from './email.service';
   
   // Update register function
   export const register = async (email: string, username: string, password: string) => {
     const hashedPassword = await bcrypt.hash(password, 10);
     const user = await prisma.user.create({
       data: {
         email,
         username,
         password: hashedPassword,
       },
     });
     
     await sendEmail(email, 'Welcome to RecipeVault', 'Thank you for registering!');
     
     return user;
   };
   ```

## Phase 4: Quality Assurance (Week 7)

### Step 1: Testing

#### Unit Tests
1. **Set Up Testing Framework**
   - Install dependencies
   ```bash
   npm install --save-dev jest @types/jest ts-jest
   ```

2. **Create Unit Tests for Services**
   - Create `tests/unit/auth.service.test.ts`
   ```typescript
   import { register, login } from '../../src/services/auth.service';
   import { PrismaClient } from '@prisma/client';
   
   const prisma = new PrismaClient();
   
   describe('Auth Service', () => {
     beforeAll(async () => {
       await prisma.user.deleteMany();
     });
     
     afterAll(async () => {
       await prisma.$disconnect();
     });
     
     it('should register a new user', async () => {
       const user = await register('test@example.com', 'testuser', 'password123');
       expect(user).toHaveProperty('id');
       expect(user.email).toBe('test@example.com');
     });
     
     it('should login a user', async () => {
       const { token, user } = await login('test@example.com', 'password123');
       expect(token).toBeDefined();
       expect(user).toHaveProperty('id');
     });
   });
   ```

#### Integration Tests
1. **Create Integration Tests for API Endpoints**
   - Create `tests/integration/auth.routes.test.ts`
   ```typescript
   import request from 'supertest';
   import app from '../../src/index';
   
   describe('Auth Routes', () => {
     it('should register a new user', async () => {
       const res = await request(app)
         .post('/api/auth/register')
         .send({
           email: 'test@example.com',
           username: 'testuser',
           password: 'password123',
         });
       expect(res.statusCode).toEqual(201);
       expect(res.body).toHaveProperty('id');
     });
     
     it('should login a user', async () => {
       const res = await request(app)
         .post('/api/auth/login')
         .send({
           email: 'test@example.com',
           password: 'password123',
         });
       expect(res.statusCode).toEqual(200);
       expect(res.body).toHaveProperty('token');
     });
   });
   ```

#### E2E Tests
1. **Set Up Playwright**
   - Install Playwright
   ```bash
   npm install --save-dev @playwright/test
   ```

2. **Create E2E Tests**
   - Create `tests/e2e/auth.spec.ts`
   ```typescript
   import { test, expect } from '@playwright/test';
   
   test('user can register and login', async ({ page }) => {
     await page.goto('/register');
     await page.fill('input[name="email"]', 'test@example.com');
     await page.fill('input[name="username"]', 'testuser');
     await page.fill('input[name="password"]', 'password123');
     await page.click('button[type="submit"]');
     
     await page.waitForURL('/login');
     await page.fill('input[name="email"]', 'test@example.com');
     await page.fill('input[name="password"]', 'password123');
     await page.click('button[type="submit"]');
     
     await page.waitForURL('/dashboard');
     await expect(page.locator('h1')).toContainText('Dashboard');
   });
   ```

### Step 2: Bug Fixes
- Address any issues found during testing
- Ensure all features work as expected
- Fix UI/UX inconsistencies

### Step 3: Performance Optimization
- Optimize images
- Implement caching
- Minimize bundle size
- Optimize database queries

### Step 4: Security Audit
- Check for vulnerabilities
- Ensure proper input validation
- Verify authentication and authorization
- Secure sensitive data

### Step 5: Accessibility Audit
- Ensure WCAG 2.1 AA compliance
- Test keyboard navigation
- Verify screen reader compatibility
- Check color contrast ratios

## Phase 5: Launch Preparation (Week 8)

### Step 1: Production Setup
1. **Set Up Production Environment**
   - Configure Vercel for frontend
   - Configure Railway for backend
   - Set up PostgreSQL database
   - Configure AWS S3 for file storage

2. **Update Environment Variables**
   - Create `.env.production`
   ```bash
   NODE_ENV=production
   PORT=3001
   DATABASE_URL=postgresql://user:password@production-db:5432/recipevault
   JWT_SECRET=your-production-jwt-secret
   JWT_EXPIRES_IN=15m
   REFRESH_TOKEN_SECRET=your-production-refresh-token-secret
   REFRESH_TOKEN_EXPIRES_IN=7d
   SMTP_USER=your-production-email@gmail.com
   SMTP_PASSWORD=your-production-app-password
   FROM_EMAIL=noreply@recipevault.com
   AWS_S3_BUCKET=recipevault-production
   AWS_ACCESS_KEY_ID=your-access-key
   AWS_SECRET_ACCESS_KEY=your-secret-key
   ```

### Step 2: Deployment
1. **Deploy Backend**
   - Push to Railway
   ```bash
   git push railway main
   ```

2. **Deploy Frontend**
   - Push to Vercel
   ```bash
   git push vercel main
   ```

### Step 3: Monitoring Setup
1. **Set Up Sentry**
   - Install Sentry SDK
   ```bash
   npm install @sentry/nextjs @sentry/node
   ```

2. **Configure Sentry**
   - Update `frontend/src/pages/_app.tsx`
   ```typescript
   import * as Sentry from '@sentry/nextjs';
   
   Sentry.init({
     dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
     tracesSampleRate: 1.0,
   });
   ```

### Step 4: Documentation
1. **Create User Guide**
   - Document how to use the app
   - Provide FAQs
   - Include troubleshooting tips

2. **Create API Documentation**
   - Document all API endpoints
   - Provide request/response examples
   - Include authentication details

### Step 5: Marketing Materials
1. **Create Landing Page**
   - Highlight key features
   - Include testimonials
   - Add call-to-action buttons

2. **Set Up Social Media**
   - Create accounts
   - Plan content calendar
   - Engage with users

## Conclusion
This implementation plan provides a detailed roadmap for developing RecipeVault from foundation to launch. Follow each phase and step to ensure a successful and timely delivery of the MVP.