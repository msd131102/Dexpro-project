# Dexpro Growth Systems - Landing Page

A complete MERN stack landing page for Dexpro Growth Systems, a revenue optimization and systems building company.

## 🚀 Project Overview

This is a professional landing page built with React, Node.js, Express, and MongoDB that showcases Dexpro's revenue systems services. The site features a dark SaaS theme with smooth animations, responsive design, and a working application form.

## 🛠️ Tech Stack

### Frontend
- **React 19** - UI framework
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **React Icons** - Icon library
- **Axios** - HTTP client for API calls

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **CORS** - Cross-origin resource sharing
- **Dotenv** - Environment variables

## 📁 Project Structure

```
dexpro-project/
├── frontend/
│   ├── src/
│   │   ├── components/          # React components
│   │   │   ├── Navbar.jsx
│   │   │   ├── HeroSection.jsx
│   │   │   ├── RevenueProblems.jsx
│   │   │   ├── RevenueFramework.jsx
│   │   │   ├── GrowthCalculator.jsx
│   │   │   ├── RevenueInfrastructure.jsx
│   │   │   ├── BusinessFit.jsx
│   │   │   ├── ProcessTimeline.jsx
│   │   │   ├── FounderMessage.jsx
│   │   │   ├── ApplicationForm.jsx
│   │   │   ├── StatsSection.jsx
│   │   │   └── Footer.jsx
│   │   ├── pages/
│   │   │   └── Home.jsx         # Main page component
│   │   ├── services/            # API services
│   │   ├── assets/              # Static assets
│   │   ├── App.jsx              # Main App component
│   │   └── main.jsx             # App entry point
│   ├── tailwind.config.js       # Tailwind configuration
│   ├── package.json             # Frontend dependencies
│   └── vite.config.js           # Vite configuration
├── backend/
│   ├── controllers/
│   │   └── applicationController.js
│   ├── models/
│   │   └── Application.js       # MongoDB model
│   ├── routes/
│   │   └── applications.js      # API routes
│   ├── config/                  # Configuration files
│   ├── server.js                # Express server
│   ├── .env                     # Environment variables
│   └── package.json             # Backend dependencies
└── README.md                    # This file
```

## 🎨 Design System

### Color Palette
- **Primary Blue**: #3B82F6
- **Dark Background**: #0B1220
- **Section Background**: #111827
- **Card Background**: #1F2937
- **Text Light**: #F9FAFB
- **Text Muted**: #9CA3AF
- **Accent Gradient**: linear-gradient(135deg, #2563EB, #4F46E5)

### Features
- Dark theme with professional SaaS aesthetic
- Responsive design for all devices
- Smooth scroll animations with Framer Motion
- Interactive elements and hover states
- Revenue calculator with real-time calculations
- Working application form with validation
- Timeline animations
- Mobile-first approach

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- MongoDB (local installation or MongoDB Atlas)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd dexpro-project
   ```

2. **Install frontend dependencies**
   ```bash
   cd frontend
   npm install
   ```

3. **Install backend dependencies**
   ```bash
   cd ../backend
   npm install
   ```

4. **Set up environment variables**
   ```bash
   # In the backend directory, create/edit .env file
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/dexpro
   NODE_ENV=development
   ```

### Running the Application

1. **Start MongoDB**
   - Make sure MongoDB is running on your system
   - Or update the MONGODB_URI in .env to use MongoDB Atlas

2. **Start the backend server**
   ```bash
   cd backend
   npm run dev
   ```
   The API will be available at `http://localhost:5000`

3. **Start the frontend development server**
   ```bash
   cd frontend
   npm run dev
   ```
   The application will be available at `http://localhost:5173`

## 📡 API Endpoints

### Applications
- `POST /api/applications` - Submit a new application
- `GET /api/applications` - Get all applications (admin)
- `GET /api/applications/:id` - Get a single application by ID (admin)

### Application Schema
```javascript
{
  name: String (required),
  email: String (required),
  company: String (required),
  revenue: String (required),
  challenge: String (required),
  timeline: String (required),
  createdAt: Date (auto-generated)
}
```

## 🎯 Key Features

1. **Navbar** - Fixed navigation with mobile menu
2. **Hero Section** - Compelling headline with CTA buttons and revenue comparison
3. **Revenue Problems** - 4 problem cards highlighting common business challenges
4. **Revenue Framework** - 4-phase framework with detailed descriptions
5. **Growth Calculator** - Interactive revenue projection calculator
6. **Revenue Infrastructure** - 6 infrastructure cards showing system components
7. **Business Fit** - Two-column layout showing perfect fit vs not suitable criteria
8. **Process Timeline** - Visual timeline showing implementation process
9. **Founder Message** - Personal message from founder with image
10. **Application Form** - Multi-field form with validation and submission
11. **Stats Section** - Key metrics and testimonials
12. **Footer** - Company info, links, and contact details

## 🎭 Animations

The site uses Framer Motion for:
- Scroll reveal animations
- Card hover effects
- Timeline animations
- Form submission feedback
- Navigation menu animations

## 🔧 Customization

### Colors
Update the color scheme in `frontend/tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      primary: "#3B82F6",
      dark: "#0B1220",
      section: "#111827",
      card: "#1F2937",
      light: "#F9FAFB",
      muted: "#9CA3AF"
    },
    backgroundImage: {
      'gradient': 'linear-gradient(135deg, #2563EB, #4F46E5)',
    }
  }
}
```

### Content
All content is easily updatable in the respective component files. Each section is clearly structured and commented for easy modification.

## 📱 Responsive Design

- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Collapsible navigation for mobile devices
- Optimized layouts for all screen sizes

## 🚀 Deployment

### Frontend (Vercel/Netlify)
1. Build the frontend: `npm run build`
2. Deploy the `dist` folder to your hosting platform

### Backend (Heroku/Railway)
1. Set environment variables in your hosting platform
2. Deploy the backend directory
3. Ensure MongoDB is accessible (MongoDB Atlas recommended)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📞 Support

For support or questions, please contact:
- Email: hello@dexpro.com
- Phone: +91 98765 43210

---

**Built with ❤️ by Dexpro Growth Systems**
