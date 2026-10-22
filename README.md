# Gatas World - Event Ticketing Platform 🎵

A modern, fully functional event ticketing platform built with HTML, CSS, and JavaScript.

## 🎯 Features

### 1. **Explore Events**

- Browse all upcoming events
- Search events by name, location, or artist
- Filter events by category (Concerts, Festivals, Workshops, Premium)
- Personalized event recommendations
- Event details with pricing and availability

### 2. **Ticket Purchase System**

- Browse and select ticket tiers (Early Bird, VIP, General Admission)
- Adjust ticket quantities with +/- buttons
- Multiple payment methods (Credit Card, Mobile Money)
- Real-time order summary and total calculation
- Secure payment validation
- Order confirmation

### 3. **Event Management Dashboard**

- View active events
- Track ticket sales and revenue
- Analytics (Page views, Conversion rate)
- Recent activity feed
- Account health status

### 4. **Event Detail Pages**

- Comprehensive event information
- Date, time, and location details
- Artist lineup
- Event description
- Organizer information
- Ticket booking

### 5. **Responsive Design**

- Mobile-friendly interface
- Works on all screen sizes
- Touch-optimized buttons
- Smooth navigation

## 📁 Project Structure

```
ticketting-site/
├── index.html           # Explore/Home page
├── dashboard.html       # Event manager dashboard
├── ticket.html         # Ticket selection & payment
├── upcoming-events.html # Event listing page
├── live-events.html    # Live events view
├── info.html           # Event detail page
├── services.html       # Services page
├── style.css           # Complete styling
├── app.js              # All JavaScript functionality
└── img/                # Image assets folder
```

## 🎨 Design Features

- **Modern Color Scheme**: Professional orange, brown, and teal palette
- **Smooth Animations**: Hover effects and transitions
- **Intuitive Navigation**: Easy movement between pages
- **Clear Visual Hierarchy**: Important elements stand out
- **Consistent Branding**: Unified design across all pages

## 🔧 JavaScript Functionality

### Core Features Implemented:

1. **Event Management**
   - Sample event data with 8+ events
   - Dynamic event rendering
   - Event filtering and search

2. **Shopping Cart**
   - Add/remove items
   - Adjust quantities
   - Persistent storage (localStorage)
   - Real-time total calculation

3. **Payment Processing**
   - Card number validation
   - Expiry date validation
   - CVV validation
   - Multiple payment method support

4. **Navigation**
   - Smooth page transitions
   - Session-based data transfer
   - History navigation

5. **Data Persistence**
   - Cart saved to localStorage
   - Session data management
   - Easy data retrieval

## 🚀 Getting Started

### Prerequisites

- Modern web browser (Chrome, Firefox, Safari, Edge)
- No server required - runs entirely client-side

### Installation

1. Download or clone the repository
2. Open `index.html` in your web browser
3. Start exploring events!

### How to Use

#### As a Customer:

1. **Browse Events**: Visit the Explore page to discover events
2. **Search & Filter**: Use search bar and filter buttons to find specific events
3. **View Details**: Click on any event to see full details
4. **Purchase Tickets**:
   - Go to the ticket page
   - Select ticket tier and quantity
   - Enter payment details
   - Complete purchase

#### As an Event Manager:

1. **Access Dashboard**: Click Dashboard in navigation
2. **View Analytics**: See revenue, ticket sales, and page views
3. **Track Events**: Monitor active events and ticket sales
4. **Recent Activity**: Check recent purchases and payouts

## 💳 Payment Information

### Test Card Details:

- **Card Number**: 4242 4242 4242 4242
- **Expiry**: Any future date (MM/YY format)
- **CVV**: Any 3 digits

_Note: This is a demo - payments are simulated_

## 📊 Sample Events

The platform includes 8 sample events:

1. Vibrant Echoes: The Fusion Fest
2. Neon Jungle Beats: Summer Finale
3. Misty Blue Sessions
4. The Attic Underground
5. Africa Tech Summit 2025
6. Rhythmic Voices Live
7. Lagos Afrobeat Fusion 2024
8. Digital Creatives Mixer

## 🎯 Key Pages

### index.html - Explore/Home

- Event discovery
- Search functionality
- Category filtering
- Personalized recommendations

### ticket.html - Checkout

- Ticket selection
- Payment information
- Order review
- Purchase confirmation

### dashboard.html - Analytics

- Revenue metrics
- Ticket sales tracking
- Conversion analytics
- Recent activity

### upcoming-events.html - Event Listing

- Full event catalog
- Detailed event cards
- Quick ticket purchase

### info.html - Event Details

- Comprehensive event information
- Artist lineup
- Location and timing
- Organizer details
- Booking options

### services.html - Service Offerings

- Platform features
- Service descriptions
- Call-to-action

## 🛠️ Customization

### Change Colors:

Edit CSS variables in `style.css`:

```css
:root {
  --primary-color: #d9531f;
  --secondary-color: #6b4423;
  --accent-color: #20c997;
  /* ... other variables */
}
```

### Add More Events:

Edit `eventsData` in `app.js`:

```javascript
const eventsData = [
  {
    id: 1,
    name: "Event Name",
    category: "concert",
    price: 50,
    // ... other properties
  },
];
```

### Update Colors for Cards:

Modify gradient backgrounds in `app.js` event data:

```javascript
image: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)";
```

## 🔐 Security Features

- Form validation for all inputs
- Card number validation
- Expiry date validation
- CVV validation
- Input sanitization
- Secure checkout process

## 📱 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers

## 🎓 Learning Resources

This project demonstrates:

- Responsive web design
- Modern CSS Grid and Flexbox
- ES6+ JavaScript
- DOM manipulation
- Event handling
- LocalStorage usage
- Form validation
- Dynamic content generation

## 🐛 Troubleshooting

### Events not displaying?

- Check if app.js is loaded correctly
- Open browser console (F12) for errors
- Clear browser cache and reload

### Cart not persisting?

- Ensure localStorage is enabled
- Check browser privacy settings
- Try a different browser

### Payment validation issues?

- Use card format: XXXX XXXX XXXX XXXX
- Expiry format must be MM/YY
- CVV must be 3-4 digits

## 📝 License

This project is created for educational and demonstration purposes.

## 👨‍💻 Development

Built with:

- HTML5
- CSS3 (with CSS Variables)
- Vanilla JavaScript (ES6+)
- Font Awesome Icons
- Google Fonts (Poppins)

## 🚀 Future Enhancements

Potential features to add:

- User authentication
- Database backend
- Real payment gateway integration
- Email confirmations
- QR code tickets
- Mobile app
- Advanced analytics
- Admin panel
- Multi-language support
- Social features

## 📞 Support

For issues or questions about the platform, check the console for debug information:

```javascript
window.debugApp.getCart();
window.debugApp.getAllEvents();
window.debugApp.clearCart();
```

---

**Enjoy using Gatas World! 🎉**
