#!/bin/bash

# Create the root project directory and navigate into it
mkdir green-tonne
cd green-tonne

# Create top-level files
touch .gitignore package.json README.md tailwind.config.js

# Create the public directory structure
mkdir -p public/images/icons
touch public/favicon.ico
# Add placeholder images (optional, for structure)
touch public/images/hero-bg.jpg
touch public/images/project1.jpg
touch public/images/project2.jpg
touch public/images/project3.jpg

# Create the main src directory structure
mkdir -p src/components/common
mkdir -p src/components/home
mkdir -p src/pages/Auth
mkdir -p src/context
mkdir -p src/hooks
mkdir -p src/services
mkdir -p src/styles
mkdir -p src/utils

# Create component files
touch src/components/Navbar.jsx
touch src/components/Footer.jsx
touch src/components/Button.jsx
touch src/components/ProjectCard.jsx
touch src/components/StatsBar.jsx
touch src/components/HowItWorksStep.jsx
touch src/components/BenefitItem.jsx
touch src/components/Tooltip.jsx

# Create page files
touch src/pages/HomePage.jsx
touch src/pages/Marketplace.jsx
touch src/pages/ProjectDetail.jsx
touch src/pages/Auth/Login.jsx
touch src/pages/Auth/Register.jsx
touch src/pages/Auth/ForgotPassword.jsx
touch src/pages/ProjectOwnerDashboard.jsx
touch src/pages/BuyerDashboard.jsx
touch src/pages/AdminDashboard.jsx
touch src/pages/Checkout.jsx
touch src/pages/ProjectVerification.jsx
touch src/pages/LiveProjectMonitoring.jsx
touch src/pages/ReportsExports.jsx
touch src/pages/Notifications.jsx
touch src/pages/ErrorStates.jsx

# Create context, hooks, services, styles, and utils files
touch src/context/AuthContext.jsx
touch src/hooks/useAuth.js
touch src/services/api.js
touch src/styles/main.css
touch src/utils/formatters.js

# Create main app files
touch src/App.jsx
touch src/index.js

echo "Project structure for green-tonne created successfully."
