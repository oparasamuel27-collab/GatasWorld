# Gatas World - Event Ticketing Platform 🎵

A client-side event ticketing demo built with HTML, CSS, and JavaScript. Cart, event drafts, published demo events, and simulated orders are stored in the browser's local storage; no real payment is processed.

## 🎯 Features

### 1. **Explore Events**

- Browse all upcoming events
- Search events by name, location, or artist
- Filter events by category (Concerts, Festivals, Workshops, Premium)
- Personalized event recommendations
- Event details with pricing and availability

### 2. **Ticket Purchase System**

- Add event tickets to a persistent cart
- Change quantities and remove items before billing
- Multiple payment methods (Credit Card, Mobile Money)
- Contact and payment-field validation for the demo flow
- Order confirmation and a ticket wallet based on saved demo orders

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
├── events.html         # Upcoming event catalog
├── cart.html           # Shopping cart and quantity editing
├── ticket.html         # Billing and simulated payment
├── order-confirmation.html # Demo receipt
├── upcoming-events.html # Purchased ticket wallet
├── live-events.html    # Upcoming/past event listing
├── info.html           # Event detail page
├── create-event.html   # Event details entry
├── ticket-tier-management.html # Ticket tiers and event publishing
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
3. **Purchase Tickets**:
   - Open an event and select Book Now (or add it from the catalog)
   - Review and adjust tickets in the cart
   - Enter billing details and choose a demo payment method
   - Complete the simulated order and view tickets in My Tickets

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

### cart.html and ticket.html - Cart and Billing

- Review, adjust, or remove cart items
- Enter billing details and choose card or mobile money demo validation
- Submit a simulated order; no real payment is taken

### events.html and upcoming-events.html - Events and My Tickets

- Browse and filter the event catalog
- View previously completed demo orders in the ticket wallet

### dashboard.html - Analytics

- Revenue metrics
- Ticket sales tracking
- Conversion analytics
- Recent activity

### live-events.html - Upcoming/Past Event Listing

- Date-filtered upcoming and past lists
- Event detail and booking links

### create-event.html and ticket-tier-management.html - Organizer Flow

- Save event details as a browser draft
- Add and remove ticket tiers
- Review and publish an event into the catalog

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
let eventsData = [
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

## 🧪 Demo Validation

- Form validation for all inputs
- Card number validation
- Expiry date validation
- CVV validation
- Basic client-side validation and output escaping
- Simulated checkout only; this project does not securely process payments or store card details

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
