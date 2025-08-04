# 🍟 McDonald's Menu

## 🚀 Live Demo

**🌐 [View Live Application](https://willow-beta.vercel.app/)**

## 🛠️ Technology Stack

### Frontend
- **Next.js 15** 
- **TypeScript**
- **Tailwind CSS** 
- **React Query** 

### Backend
- **MongoDB Atlas** - Cloud database
- **Mongoose** - Database ODM
- **Next.js API Routes** - Serverless functions

### DevOps & Tools
- **Docker** - Containerization
- **ESLint** - Code quality
- **Vercel** - Deployment platform
- **AWS (S3 & CloudFront)** - CDN for Images

## 🗂️ Project Structure

```
willow/
├── 📁 app/                          # Next.js App Router
│   ├── 📁 api/                      # API Routes
│   │   ├── 📁 categories/[id]/      # Category-specific products
│   │   ├── 📁 nutrients/            # Nutritional data
│   │   └── 📁 products/             # Product CRUD operations
│   ├── 📁 category/[id]/            # Dynamic category pages
│   ├── 📁 product/[id]/             # Dynamic product detail pages
│   ├── layout.tsx                   # Root layout with metadata
│   ├── page.tsx                     # Homepage
│   └── globals.css                  # Global styles & fonts
│
├── 📁 components/                   # Reusable React Components
│
│
├── 📁 constants/                    # Application Constants
│   ├── categories.ts                # Category definitions
│   ├── footer.ts                    # Footer content
│   ├── header.ts                    # Navigation items
│   ├── nutrition.ts                 # Nutrition display config
│   └── index.ts                     # Exported constants
│
├── 📁 hooks/                        # Custom React Hooks
│   └── useProducts.ts               # Product data fetching
│
├── 📁 lib/                          # Backend Logic
│   ├── 📁 actions/                  # Server actions
│   │   ├── nutrient.actions.ts      # Nutrition data operations
│   │   └── product.actions.ts       # Product data operations
│   ├── 📁 models/                   # MongoDB schemas
│   │   ├── nutrient.model.ts        # Nutrition data model
│   │   └── product.model.ts         # Product data model
│   └── mongoose.ts                  # Database connection
│
├── 📁 providers/                    # React Context Providers
│   └── QueryProvider.tsx           # React Query setup
│
├── 📁 public/                       # Static Assets
│   ├── 📁 favicon/                  # McDonald's favicon set
│   ├── 📁 fonts/                    # Speedee font family
│   └── 📁 images/                   # Category images
│
├── 📁 types/                        # TypeScript Definitions
│   ├── errors.ts                   # Custom error classes
│   └── index.ts                    # Core type definitions
│
├── 🐳 docker-compose.yml            # Docker configuration
├── 🐳 Dockerfile                    # Container setup
├── ⚙️ next.config.js               # Next.js configuration
├── 📦 package.json                 # Dependencies
└── 📚 README.md                    
```

## 🚀 Getting Started

### Quick Demo
Visit the live application: **[https://willow-beta.vercel.app/](https://willow-beta.vercel.app/)**

### Run Locally with Docker

**Prerequisites:**
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) installed

**Steps:**
```bash
# 1. Clone the repository
git clone https://github.com/nhanng19/willow.git
cd willow

# 2. Set up environment variables
cp .env.example .env.local
# Edit .env.local with your MongoDB connection string and CDN URL

# 3. Run with Docker
docker-compose up --build

# 4. Open browser
open http://localhost:3000
```

### Local Development

**Prerequisites:**
- Node.js 18+
- MongoDB Atlas account

**Steps:**
```bash
git clone https://github.com/nhanng19/willow.git
cd willow
npm install

cp .env.example .env.local
# Add your MongoDB URL and CDN URL to .env.local

# 3. Run development server
npm run dev

open http://localhost:3000
```