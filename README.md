# Buddo Junior School Website

A responsive, static website for Buddo Junior School built with HTML, CSS, and JavaScript.

## Features

- 📱 Fully responsive design
- 🎨 Modern UI with smooth animations
- 🖼️ Image gallery with hover effects
- 📝 Registration form with validation
- 🎠 Hero slideshow with auto-advance
- 💬 Rotating inspirational quotes
- 📍 Contact information and map placeholder

## Project Structure

```
School_website/
├── css/
│   └── style.css           # All styles
├── js/
│   └── main.js             # Interactive functionality
├── images/                  # Local images
├── index.html              # Home page
├── about.html              # About page
├── academics.html          # Academics page
├── gallery.html            # Gallery page
├── contact.html            # Contact & Registration
├── vercel.json             # Vercel configuration
└── .gitignore              # Git ignore rules
```

## Deploy to Vercel

### Option 1: Vercel CLI (Recommended)

1. **Install Vercel CLI** (if not already installed):
   ```bash
   npm install -g vercel
   ```

2. **Navigate to project directory**:
   ```bash
   cd c:\Users\hp\Desktop\School_website
   ```

3. **Deploy**:
   ```bash
   vercel
   ```

4. **Follow the prompts**:
   - Login to your Vercel account
   - Confirm project settings
   - Your site will be deployed!

5. **Deploy to production**:
   ```bash
   vercel --prod
   ```

### Option 2: GitHub Integration

1. **Initialize Git repository**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```

2. **Push to GitHub**:
   ```bash
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

3. **Connect to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Click "Deploy"

### Option 3: Vercel Dashboard

1. Go to [vercel.com](https://vercel.com)
2. Click "Add New..." → "Project"
3. Drag and drop your project folder
4. Vercel will automatically detect it as a static site
5. Click "Deploy"

## Local Development

Simply open `index.html` in your browser, or use a local server:

```bash
# Using Python
python -m http.server 8000

# Using Node.js (if installed)
npx serve
```

Then visit `http://localhost:8000`

## Pages

- **Home** - Welcome page with hero slideshow and features
- **About** - School history, mission, vision, and achievements
- **Academics** - Curriculum details and class structure
- **Gallery** - Photo gallery with interactive hover effects
- **Contact** - Contact information and registration form

## Technologies

- HTML5
- CSS3 (Grid, Flexbox, CSS Variables)
- Vanilla JavaScript (ES6+)
- Google Fonts (Nunito)

## Contact

- **Phone**: +256 772 489724
- **Email**: info@budojunior.ac.ug
- **Address**: Nakasozi, Buddo Wakiso, Uganda

---

© 2026 Buddo Junior School. All rights reserved.
