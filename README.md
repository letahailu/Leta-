# Nemona Leta - Property Rental & Sales Agency Website

## 🏠 Project Overview

Nemona Leta is a modern, fully responsive website for a property rental and sales agency in Addis Ababa, Ethiopia. The website is built with HTML5, CSS3, and vanilla JavaScript - no frameworks required!

## ✨ Features

### 1. **Advanced Search & Filtering**
- Real-time property search by name, location, or description
- Price range filtering (Low/Medium/High)
- Property type filtering (Apartment/Villa/Office/Land)
- Combined filters work together seamlessly

### 2. **Property Listings**
- Beautiful property cards with images/icons
- Property details: bedrooms, bathrooms, area (m²)
- Price display in Ethiopian Birr (ETB)
- Quick contact buttons for each property

### 3. **Contact Options**
- Direct phone call button
- WhatsApp integration with pre-filled messages
- Contact form with validation
- Multiple contact methods in footer

### 4. **Professional Design**
- Modern, clean UI with blue and gold color scheme
- Smooth animations and transitions
- Fully responsive (mobile, tablet, desktop)
- Sticky navigation bar
- Hamburger menu for mobile devices

### 5. **Form Validation**
- Client-side validation for all form fields
- Custom error messages in Amharic
- Success/error feedback
- Real-time validation

### 6. **Performance**
- No external dependencies (except Font Awesome icons)
- Fast loading
- SEO-friendly structure
- Accessibility features

## 📁 File Structure

```
nemona-leta-website/
├── index.html      # Main HTML file
├── styles.css      # All styling (responsive design)
├── script.js       # JavaScript functionality
└── README.md       # This file
```

## 🚀 Getting Started

### Quick Start
1. Clone or download the repository
2. Open `index.html` in your web browser
3. That's it! No build process or dependencies needed.

### Deployment
- **GitHub Pages**: Push to GitHub and enable Pages in settings
- **Netlify**: Drag and drop the folder
- **Vercel**: Import from GitHub
- **Traditional Hosting**: Upload files via FTP

## 🔧 Customization Guide

### Adding More Properties

Edit `script.js` and add to the `properties` array:

```javascript
{
    id: 9,
    name: 'Your Property Name',
    type: 'apartment', // apartment, villa, office, land
    location: 'Location Name',
    price: 30000,
    bedrooms: 2,
    bathrooms: 1,
    area: 85,
    description: 'Property description in Amharic',
    icon: 'fas fa-home'
}
```

### Changing Contact Information

**In `index.html`:**
- Phone: Search for `+251913445026`
- WhatsApp: Search for `251917648933`
- Email: Search for `nemona.leta@gmail.com`
- Bank Account: Search for `1000212038141`

**In `script.js`:**
- Update phone numbers in `contactProperty()` and `whatsappProperty()` functions

### Changing Colors

**In `styles.css`, update the CSS variables:**

```css
:root {
    --primary-color: #1a2a6c;      /* Main blue */
    --secondary-color: #f1c40f;    /* Gold/yellow */
    --accent-color: #e74c3c;       /* Red for alerts */
    --text-color: #333;
    --light-bg: #f9f9f9;
}
```

### Changing Hero Background

The hero section uses a gradient overlay. To add a custom image:

```css
.hero {
    background: linear-gradient(rgba(26, 42, 108, 0.7), rgba(26, 42, 108, 0.7)), 
                url('your-image-url.jpg');
    background-size: cover;
    background-position: center;
}
```

## 📱 Browser Compatibility

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 🎨 Design System

### Colors
- **Primary**: #1a2a6c (Navy Blue)
- **Secondary**: #f1c40f (Gold)
- **Accent**: #e74c3c (Red)
- **Light Background**: #f9f9f9
- **Text**: #333

### Spacing
- Mobile padding: 20px
- Section padding: 80px vertical, 0 horizontal
- Card gap: 20-30px

### Typography
- Font Family: Helvetica Neue, system fonts
- Line Height: 1.6
- Heading Sizes: 48px (h1), 36px (h2), 20px (h3)

## 🔐 Security Considerations

- No sensitive data is stored in the frontend
- Form data should be sent to a secure backend
- Currently, form is console-logged for demo purposes
- In production, integrate with a backend service (Node.js, Python, PHP, etc.)

## 📊 Analytics Setup

To add Google Analytics, insert this in the `<head>` of `index.html`:

```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

## 🐛 Troubleshooting

### Properties Not Showing
- Check browser console for errors
- Ensure `script.js` is loaded
- Verify `propertiesGrid` element exists in HTML

### WhatsApp Not Opening
- Verify phone number is in format: `251XXXXXXXXX` (without +)
- Check browser allows pop-ups
- Ensure user has WhatsApp installed or web.whatsapp.com available

### Form Not Submitting
- Check browser console for JavaScript errors
- Ensure all required fields are filled
- Verify form validation rules

## 📞 Support

**Contact Information:**
- **Phone**: +251913445026
- **WhatsApp**: +251917648933
- **Email**: nemona.leta@gmail.com
- **Location**: Addis Ababa, Ethiopia
- **Bank Account**: 1000212038141

## 📄 License

Free to use and modify for commercial and personal projects.

## 🎯 Future Enhancements

- [ ] Backend integration for form submission
- [ ] Database for dynamic property listings
- [ ] User authentication system
- [ ] Advanced filtering (price, area range)
- [ ] Property image gallery
- [ ] Map integration (Google Maps)
- [ ] Virtual tours/3D views
- [ ] Multi-language support
- [ ] Payment integration
- [ ] Admin dashboard

## 👨‍💻 Development

Built with:
- **HTML5** - Semantic markup
- **CSS3** - Modern styling, flexbox, grid, animations
- **JavaScript (Vanilla)** - No frameworks, pure JS
- **Font Awesome** - Icons library

---

**Created for Nemona Leta Property Agency**

*Last Updated: 2026-05-13*