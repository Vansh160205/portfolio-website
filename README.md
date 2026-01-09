# Portfolio Website with Enquiry Management System

A full-stack portfolio website built with the MERN stack, featuring a client enquiry system with admin dashboard. The application allows potential clients to submit project enquiries, while administrators can manage, search, and track all submissions through a protected dashboard.

---

## Live Demo

- **Frontend:** [Frontend URL](https://portfolio-website-av89312te-vansh160205s-projects.vercel.app/)
- **Backend API:** [Backend URL](https://portfolio-website-zm2t.onrender.com/health/)
- **Loom Demo Video:** [Loom Video](https://www.loom.com/share/f4d36660dacb47dc9014c54b2827b72d)

---

## Features

### Public Pages
- Responsive portfolio landing page with professional introduction
- Project enquiry form with client-side and server-side validation
- Clean, modern UI with consistent design language

### Enquiry Management Dashboard (Admin)
- View all enquiries in a paginated table format
- Search enquiries by client name, project name, or phone number
- View detailed enquiry information in a modal
- Edit existing enquiries
- Delete enquiries with confirmation
- Real-time feedback with toast notifications

### Authentication
- JWT-based admin authentication
- Protected routes for dashboard access
- Secure token storage and management
- Logout functionality

### Technical Features
- Server-side pagination with customizable page size
- Debounced search to optimize API calls
- Form validation using Zod schemas (shared validation logic)
- RESTful API design
- Responsive design for mobile and desktop

---

## Tech Stack

### Frontend
| Technology | Purpose |
|------------|---------|
| React 18 | UI library |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| React Router v6 | Client-side routing |
| React Hook Form | Form management |
| Zod | Schema validation |
| Axios | HTTP client |
| React Hot Toast | Notifications |
| Bun | Runtime and package manager |

### Backend
| Technology | Purpose |
|------------|---------|
| Node.js | Runtime environment |
| Express | Web framework |
| TypeScript | Type safety |
| MongoDB | Database |
| Mongoose | ODM |
| JWT | Authentication |
| Zod | Request validation |
| Bun | Runtime and package manager |

---

## Project Flow

### Public User Flow
1. User lands on the portfolio homepage
2. User clicks "Hire Me" or navigates to Contact page
3. User fills out the enquiry form with project details
4. Form validates input and submits to the API
5. User receives confirmation of successful submission

### Admin Flow
1. Admin navigates to login page
2. Admin enters credentials and authenticates
3. Admin is redirected to the enquiry dashboard
4. Admin can search, view, edit, or delete enquiries
5. Admin can navigate through paginated results
6. Admin can logout to end the session

---

## Folder Structure

```
project-root/
├── client/                 # Frontend application
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Route page components
│   │   ├── layouts/        # Layout wrappers
│   │   ├── hooks/          # Custom React hooks
│   │   ├── lib/            # Utilities, API client, validators
│   │   └── main.tsx        # Application entry point
│   ├── index.html
│   └── package.json
│
├── server/                 # Backend application
│   ├── src/
│   │   ├── controllers/    # Route handlers
│   │   ├── models/         # Mongoose schemas
│   │   ├── routes/         # API route definitions
│   │   ├── middlewares/    # Auth and error handling
│   │   ├── schemas/     # Zod validation schemas
│   │   ├── config/         # Database configuration
│   │   └── index.ts        # Server entry point
│   └── package.json
│
└── README.md
```

---

## Environment Variables

### Backend (`server/.env`)

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/portfolio
JWT_SECRET=your_jwt_secret_key
NODE_ENV=development
```

### Frontend (`client/.env`)

```env
VITE_API_URL=http://localhost:5000/api
```

---

## Local Setup Instructions

### Prerequisites
- Node.js v18+ or Bun runtime
- MongoDB instance (local or Atlas)
- Git

### 1. Clone the Repository

```bash
git clone <repository-url>
cd <project-folder>
```

### 2. Backend Setup

```bash
cd server
bun install
cp .env.example .env
# Configure environment variables in .env
bun run dev
```

The server will start on `http://localhost:5000`

### 3. Frontend Setup

```bash
cd client
bun install
cp .env.example .env
# Configure VITE_API_URL in .env
bun run dev
```

The client will start on `http://localhost:5173`

---

## Authentication Details

### Admin Login

The application uses JWT-based authentication for admin access.

**Default Admin Credentials:**
- Email: `admin@example.com`
- Password: `admin123`

### Protected Routes

| Route | Access |
|-------|--------|
| `/` | Public |
| `/contact` | Public |
| `/login` | Public |
| `/enquiries` | Admin only |

### Token Handling
- JWT token is stored in localStorage upon successful login
- Token is attached to API requests via Axios interceptor
- Token is cleared on logout or authentication failure

---

## API Overview

### Public Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/enquiries` | Submit new enquiry |
| POST | `/api/auth/login` | Admin login |

### Protected Endpoints (Require JWT)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/enquiries` | List enquiries (paginated) |
| GET | `/api/enquiries/:id` | Get single enquiry |
| PUT | `/api/enquiries/:id` | Update enquiry |
| DELETE | `/api/enquiries/:id` | Delete enquiry |

### Query Parameters for GET `/api/enquiries`

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| page | number | 1 | Page number |
| limit | number | 10 | Items per page (max: 50) |
| search | string | - | Search term |

### Response Format (Paginated)

```json
{
  "data": [...],
  "pagination": {
    "total": 50,
    "page": 1,
    "limit": 10,
    "totalPages": 5
  }
}
```

---

## Bonus Features Implemented

- **Server-side Search:** Full-text search across client name, project name, and phone number fields
- **Server-side Pagination:** Efficient data loading with skip/limit queries
- **Debounced Search Input:** Reduces API calls while typing
- **Responsive Design:** Mobile-first approach with adaptive layouts
- **Loading States:** Skeleton and spinner states for better UX
- **Empty States:** Contextual messages for no data and no results
- **Form Validation:** Comprehensive client and server-side validation with Zod

---

## Future Improvements

- Email notifications on new enquiry submission
- Export enquiries to CSV/Excel
- Enquiry status tracking (New, In Progress, Closed)
- Dashboard analytics and charts
- Password reset functionality
- Rate limiting for API endpoints

---

## Author

**Vansh Vagadia**

This project was developed as part of an internship assignment submission. The codebase demonstrates proficiency in full-stack development using modern technologies and best practices including TypeScript, proper project structure, validation, authentication, and responsive design.

For any questions regarding this submission, please reach out via the provided contact information.

---

## Repository

The complete source code with detailed commit history is available at: `https://github/Vansh160205/portfolio-website/`

Each commit follows conventional commit standards and represents incremental, logical progress in the development process.
