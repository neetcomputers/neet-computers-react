# NEET Computers - React Port

A modern React rebuild of the NEET Computers website, preserving all original content, pricing, and links while improving presentation and mobile responsiveness.

## Tech Stack

- **Framework:** React 18.2.0
- **Routing:** React Router DOM 6.20.0
- **Build Tool:** Create React App (react-scripts 5.0.0)
- **Styling:** Custom CSS with Inter font family
- **Icons:** Bootstrap Icons 1.11.1

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js:** Version 16.x or higher (recommended: 18.x LTS)
- **npm:** Version 8.x or higher (comes with Node.js)
- **Git:** For version control (optional but recommended)

You can check your versions by running:
```bash
node --version
npm --version
```

## Installation

### Step 1: Clone or Navigate to the Project

If you have the repository cloned:
```bash
cd /path/to/neet-site-react
```

If you need to clone it:
```bash
git clone <repository-url>
cd neet-site-react
```

### Step 2: Install Dependencies

Run the following command to install all required packages:

```bash
npm install
```

This will install:
- react (^18.2.0)
- react-dom (^18.2.0)
- react-scripts (5.0.1)
- react-router-dom (^6.20.0)

### Step 3: Start the Development Server

Once dependencies are installed, start the local development server:

```bash
npm start
```

The site will open automatically in your browser at `http://localhost:3000`

If it doesn't open automatically, navigate to that URL manually.

## Available Scripts

### `npm start`
Runs the app in development mode at [http://localhost:3000](http://localhost:3000).
- Hot reload is enabled - changes to your code will automatically refresh the browser
- Shows lint errors in the console

### `npm test`
Launches the test runner in interactive watch mode.

### `npm run build`
Builds the app for production to the `build` folder.
- Optimizes and minifies all code
- Ready for deployment to hosting services

### `npm run eject`
**Note: This is a one-way operation!**
Removes the single config file and copies configuration files into your project for full control.

## Project Structure

```
neet-site-react/
├── public/
│   └── index.html          # HTML template
├── src/
│   ├── components/         # Reusable components
│   ├── pages/
│   │   ├── About.js       # About page component
│   │   ├── Contact.js     # Contact page component
│   │   ├── Portfolio.js   # Portfolio page component
│   │   ├── Pay.js         # Payment page component
│   │   ├── Reviews.js     # Reviews page component
│   │   └── Services.js    # Services page component
│   ├── App.js             # Main app component with routing
│   ├── App.css            # Global styles
│   └── index.js           # Entry point
├── package.json           # Dependencies and scripts
└── README.md              # This file
```

## Pages Included

- **Home** (`/`) - Welcome message and gallery
- **About** (`/about`) - Jade & Aria's story and certifications
- **Services** (`/services`) - Commission and service pricing
- **Portfolio** (`/portfolio`) - Showcase of builds
- **Reviews** (`/reviews`) - Customer testimonials
- **Pay** (`/pay`) - Payment methods information
- **Contact** (`/contact`) - Contact information and form

## Deployment

### Building for Production

```bash
npm run build
```

This creates an optimized `build/` folder ready for deployment.

### Recommended Hosting Options

1. **Cloudflare Pages** (Recommended for private repos)
   - Connect your GitHub repository
   - Automatic builds on push
   - Free tier supports private repos

2. **GitHub Pages** (Requires public repo or paid plan)
   ```bash
   npm install --save-dev gh-pages
   npm run deploy
   ```

3. **Netlify**
   - Drag and drop the `build/` folder
   - Or connect your GitHub repository

## Troubleshooting

### Port Already in Use
If port 3000 is busy, run:
```bash
PORT=3001 npm start
```

### Dependencies Not Installing
Try clearing npm cache:
```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### Build Fails
Check for linting errors in `src/` files and ensure all imports are correct.

## Notes

- All original content from the static site has been preserved
- Pricing, services, and contact information match the source exactly
- Mobile responsive design is built-in
- No external APIs or credentials required for local development

## License

Copyright ©2026 NEET Computers LLC

---

Built with 💜 by Yuno Gasai for Jade and Aria
