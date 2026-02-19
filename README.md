# Nathan's Portfolio

A modern, responsive portfolio website built with React, Vite, and Tailwind CSS.

## Features

- 📱 Fully responsive design (mobile, tablet, desktop)
- ✨ Modern animations and interactions
- 🎨 Light color scheme with teal/blue accents
- 📸 Photo integration on home page
- 🎬 Portfolio grid with filtering and project details
- 📚 Teaching philosophy and case studies
- 🎓 Course information and curriculum details
- 💼 Professional about page with expertise areas
- 📧 Contact form

## Local Development

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Setup

1. Clone or download this repository
2. Navigate to the project folder
3. Install dependencies:
```bash
   npm install
```

4. Start development server:
```bash
   npm run dev
```

5. Open http://localhost:5173 in your browser

### Build for Production
```bash
npm run build
```

This creates a `dist` folder with optimized files ready for deployment.

## Deployment

### Option 1: Netlify (Recommended)

1. Go to https://app.netlify.com
2. Sign up or log in
3. Click "Add new site" → "Deploy manually"
4. Drag and drop the `dist` folder
5. Your site is live!

**To connect custom domain:**
- In Netlify dashboard: Site settings → Domain management → Add custom domain

### Option 2: GitHub Pages

1. Create a GitHub repository: `nathan-portfolio`
2. Update `vite.config.js`:
```javascript
   base: '/nathan-portfolio/', // Your repo name
```
3. Build: `npm run build`
4. Rename `dist` folder to `docs`
5. Push to GitHub
6. In repo settings → Pages → Source: Deploy from a branch
7. Select: branch `main`, folder `/docs`
8. Site will be live at: `https://[username].github.io/nathan-portfolio/`

### Option 3: Vercel

1. Go to https://vercel.com
2. Connect your GitHub repository
3. Import project
4. Deploy automatically

## Customization

### Update Your Information

**Home Page:**
- Update your name, title, and description in the hero section
- Add your photo URL (use imgur.com)

**Portfolio:**
- Edit projects array with your own projects
- Update project titles, descriptions, tools, categories, year

**Teaching:**
- Update philosophy text
- Edit courses array with your courses
- Update case studies with your partnerships

**About:**
- Rewrite your bio
- Update expertise areas
- Add your awards and recognition

**Contact:**
- Update email address
- Add your social media links (GitHub, LinkedIn, etc.)
- Update location and office information

### Change Colors

Edit `tailwind.config.js` to customize the color scheme:
```javascript
theme: {
  extend: {
    colors: {
      primary: '#your-color',
    }
  }
}
```

Or use different Tailwind colors by updating class names (currently using `teal` and `blue`).

## File Hosting for Images

### For Your Profile Photo:
1. Go to https://imgur.com
2. Upload your image
3. Right-click image → "Copy link"
4. Paste URL in the home page image input field

### For Project Thumbnails:
Currently using gradient placeholders. To add real images:
1. Update `thumbnail` property in projects array to use image URLs
2. Or upload to imgur and reference the URLs

## Troubleshooting

### Port Already in Use
```bash
# Use a different port
npm run dev -- --port 3000
```

### Build Fails
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Images Don't Load
- Ensure URL starts with `https://`
- Verify image is publicly accessible
- Check browser console for CORS errors

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## Future Enhancements

- [ ] Add blog section
- [ ] Integrate email backend for contact form
- [ ] Add video project embeds
- [ ] SEO optimization
- [ ] Analytics integration
- [ ] Dark mode toggle

## License

Personal use. All content and design © Nathan.

## Questions?

Reach out via the contact page or email.