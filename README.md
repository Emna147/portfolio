# Portfolio Website - Horizontal Scroll Design

A modern, award-winning style portfolio website with horizontal scrolling, inspired by Brice Clain's portfolio featured on Awwwards.

## Features

- **Horizontal Scrolling**: Unique horizontal navigation experience (scroll vertically to move horizontally)
- **Loading Animation**: Professional loading screen with progress bar
- **Smooth Animations**: Parallax effects, fade-ins, and smooth transitions
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile (switches to vertical on mobile)
- **Modern Aesthetics**: Gradient backgrounds, glass-morphism, and contemporary design
- **Contact Form**: Interactive form for client inquiries
- **Cookie Notice**: GDPR-compliant cookie notification
- **Project Showcase**: Beautiful grid layout for your work
- **Testimonials**: Client reviews section with hover effects
- **Social Media Integration**: Links to your professional profiles
- **Progress Indicators**: Top progress bar and scroll indicator

## Structure

```
portfolio/
├── index.html          # Main HTML file with horizontal scroll sections
├── styles.css          # All styling, animations, and responsive design
├── script.js           # Horizontal scroll logic and interactivity
└── README.md          # This file
```

## How It Works

The portfolio uses a **horizontal scrolling technique** where:
1. You scroll vertically (normal scroll)
2. JavaScript translates this to horizontal movement
3. Each section is full-screen (100vw x 100vh)
4. Smooth transforms create the sliding effect

## Sections

## Customization Guide

### 1. Personal Information

**In `index.html`, update:**

- Line 6: Change page title
- Line 46: Replace "Emna" with your name
- Line 233: Update biography section with your name and location
- Line 249-252: Add your LinkedIn and other professional links

### 2. Contact Information

**In `index.html`, update:**

- Line 268: Your email address
- Line 269: Your phone number
- Line 282-308: Your social media URLs (Instagram, LinkedIn, GitHub)

### 3. Projects

**Replace placeholder projects:**

- Update project names (Lines 77-95)
- Add project descriptions
- Replace placeholder images with your actual project images
- Add links to live projects or case studies

### 4. Skills & Services

**Customize what you offer:**

- Line 243-248: Update skill items
- Line 113-122: Modify service descriptions

### 5. Testimonials

**Add real client feedback:**

- Lines 196-218: Replace with actual client testimonials
- Include client names, companies, and feedback

### 6. Colors & Branding

**In `styles.css`, customize:**

```css
:root {
    --primary-color: #667eea;      /* Main brand color */
    --secondary-color: #764ba2;    /* Secondary accent */
    --accent-color: #f093fb;       /* Highlight color */
}
```

### 7. Images

Replace placeholder images:
- Project screenshots: Use `https://via.placeholder.com` URLs or upload real images
- Consider creating an `img/` folder for better organization

## Running the Portfolio

### Option 1: Direct Open
Simply open `index.html` in your web browser.

### Option 2: Local Server
For better performance and testing:

```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx http-server

# Using PHP
php -S localhost:8000
```

Then visit `http://localhost:8000` in your browser.

## Deployment

### GitHub Pages
1. Create a GitHub repository
2. Push your portfolio files
3. Go to Settings → Pages
4. Select main branch as source
5. Your site will be live at `https://yourusername.github.io/repository-name`

### Netlify
1. Drag and drop your portfolio folder to Netlify
2. Your site goes live instantly
3. Free custom domain support

### Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in your portfolio directory
3. Follow the prompts

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Performance Tips

1. **Optimize Images**: Compress all images before uploading
2. **Minimize Files**: Consider minifying CSS/JS for production
3. **Use WebP**: Convert images to WebP format for better performance
4. **Lazy Loading**: Add lazy loading for images below the fold

## Accessibility

The portfolio includes:
- Semantic HTML5 elements
- ARIA labels for icons
- Keyboard navigation support
- Sufficient color contrast
- Responsive font sizes

## Future Enhancements

Consider adding:
- [ ] Dark mode toggle
- [ ] Multi-language support
- [ ] Blog section
- [ ] Project filtering
- [ ] Contact form backend (EmailJS, Formspree)
- [ ] Google Analytics
- [ ] SEO meta tags
- [ ] Open Graph tags for social sharing

## License

Free to use for personal and commercial projects.

## Credits

Inspired by modern web design trends and professional portfolios.

---

**Need help?** Feel free to customize this portfolio to match your personal brand and style!
