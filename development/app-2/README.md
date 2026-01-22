# GENZRIOT App

A full-stack web application designed for Gen Z users, focusing on social interaction, content creation, and community engagement.

## Features

- User authentication and profiles
- Content creation and sharing
- Social interactions (likes, comments, shares)
- Real-time notifications
- Community features and groups
- Personalized feeds and recommendations

## Tech Stack

### Frontend
- **Framework**: Next.js (App Router)
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **State Management**: Zustand
- **Authentication**: NextAuth.js
- **Forms**: React Hook Form
- **Validation**: Zod
- **HTTP Client**: Axios

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **API Style**: REST
- **Authentication**: JWT
- **Database**: PostgreSQL
- **ORM**: Prisma
- **File Storage**: AWS S3

### Infrastructure
- **Hosting**: Vercel (Frontend), Railway (Backend)
- **Database**: Railway PostgreSQL
- **Storage**: AWS S3
- **CI/CD**: GitHub Actions

## Getting Started

### Prerequisites
- Node.js (v18+)
- npm or yarn
- PostgreSQL
- AWS S3 account (for file storage)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/genzriot-app.git
cd genzriot-app
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

4. Run database migrations:
```bash
npm run prisma:migrate
```

5. Start the development server:
```bash
npm run dev
```

## Project Structure

```
project-root/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── app/
│   │   ├── components/
│   │   ├── lib/
│   │   ├── store/
│   │   └── types/
│   └── ...
├── backend/
│   ├── src/
│   ├── prisma/
│   └── ...
├── shared/
│   ├── types/
│   └── ...
└── ...
```

## Development Commands

### Frontend
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run linter
npm run type-check   # Run TypeScript checks
npm run test         # Run tests
```

### Backend
```bash
npm run dev          # Start development server
npm run build        # Build TypeScript to JavaScript
npm run start        # Start production server
npm run lint         # Run linter
npm run type-check   # Run TypeScript checks
npm run test         # Run tests
npm run prisma:migrate  # Run database migrations
npm run prisma:studio   # Open Prisma Studio
npm run prisma:seed     # Seed database
```

## Contributing

Please read [CONTRIBUTING.md](CONTRIBUTING.md) for details on our code of conduct and the process for submitting pull requests.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Contact

For questions or support, please contact:
- Email: support@genzriot.com
- Twitter: @genzriot
