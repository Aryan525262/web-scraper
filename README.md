# Web Scraper

A full-stack web application for scraping and managing stories from various sources. Features user authentication, story scraping, bookmarking, and a responsive React frontend.

## Features

- User registration and authentication (JWT-based)
- Automated story scraping from web sources
- Story management and bookmarking
- Responsive React frontend with routing
- RESTful API backend with Express.js
- MongoDB database for data persistence

## Tech Stack

### Frontend
- React 19
- Vite (build tool)
- React Router DOM
- Axios (HTTP client)
- CSS (styling)

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- Cheerio for web scraping
- bcryptjs for password hashing

## Prerequisites

Before running this project, make sure you have the following installed:

- [Node.js](https://nodejs.org/) (version 16 or higher)
- [npm](https://www.npmjs.com/) (comes with Node.js)
- [MongoDB](https://www.mongodb.com/) (local installation or cloud service like MongoDB Atlas)

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd web-scraper
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Environment Setup

1. Create a `.env` file in the root directory:
   ```bash
   cp .env.example .env  # If .env.example exists, otherwise create manually
   ```

2. Update the `.env` file with your configuration:
   ```env
   MONGO_URI=mongodb://localhost:27017/web-scraper
   JWT_SECRET=your-super-secret-jwt-key-here
   CLIENT_URL=http://localhost:5173
   PORT=5000
   ```

   - `MONGO_URI`: Your MongoDB connection string
   - `JWT_SECRET`: A secret key for JWT token signing (use a strong, random string)
   - `CLIENT_URL`: The URL where your frontend runs (default: http://localhost:5173)
   - `PORT`: The port for the backend server (default: 5000)

## Database Setup

Ensure MongoDB is running on your system:

- For local MongoDB: Start the MongoDB service
- For MongoDB Atlas: Update `MONGO_URI` with your cloud connection string

## Running the Application

### Development Mode (Recommended)

Run both frontend and backend concurrently:
```bash
npm run dev:full
```

This will start:
- Backend server on `http://localhost:5000`
- Frontend development server on `http://localhost:5173`

### Run Separately

#### Backend Only
```bash
npm run dev:server  # With nodemon for auto-restart
# or
npm run server     # Without nodemon
```

#### Frontend Only
```bash
npm run dev
```

### Production Build

1. Build the frontend:
   ```bash
   npm run build
   ```

2. Start the production server:
   ```bash
   npm run server
   ```

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile (protected)

### Stories
- `GET /api/stories` - Get all stories
- `POST /api/stories` - Create a new story (protected)
- `GET /api/stories/:id` - Get a specific story
- `PUT /api/stories/:id` - Update a story (protected)
- `DELETE /api/stories/:id` - Delete a story (protected)

### Scraping
- `POST /api/scrape` - Trigger story scraping

### Health Check
- `GET /api/health` - Server health check

## Project Structure

```
web-scraper/
├── server/                 # Backend code
│   ├── config/
│   │   └── db.js          # Database configuration
│   ├── controllers/       # Route controllers
│   ├── middleware/        # Custom middleware
│   ├── models/           # Mongoose models
│   ├── routes/           # API routes
│   ├── utils/            # Utility functions (scraper)
│   └── server.js         # Main server file
├── src/                   # Frontend code
│   ├── components/       # React components
│   ├── context/          # React context (Auth)
│   ├── pages/            # Page components
│   └── assets/           # Static assets
├── public/               # Public assets
├── .env                  # Environment variables
├── package.json          # Dependencies and scripts
└── vite.config.js        # Vite configuration
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.
