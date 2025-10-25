# AngularJS Single Page Application

A simple and elegant Single Page Application (SPA) built with AngularJS 1.8.2.

## Features

- Client-side routing with ngRoute
- Multiple views (Home, About, Contact)
- Data binding and two-way communication
- Responsive design
- Form validation
- Modern gradient UI

## File Structure

```
AngularJS1/
├── index.html          # Main HTML file
├── app.js              # AngularJS module, routes, and controllers
├── styles.css          # CSS styling
├── views/
│   ├── home.html       # Home page view
│   ├── about.html      # About page view
│   └── contact.html    # Contact page view
└── README.md           # This file
```

## How to Run

1. Simply open `index.html` in a web browser
2. Or use a local web server:
   ```bash
   python -m http.server 8000
   # Then navigate to http://localhost:8000
   ```

## Technologies Used

- **AngularJS 1.8.2** - JavaScript framework
- **HTML5** - Markup language
- **CSS3** - Styling with gradients and animations
- **ngRoute** - Client-side routing

## Application Structure

### Controllers

- **HomeController** - Manages the home page with feature list
- **AboutController** - Displays information about technologies used
- **ContactController** - Handles contact form submission and validation

### Routes

- `/` - Home page
- `/about` - About page
- `/contact` - Contact page

## Features Demonstrated

- Module definition and dependency injection
- Routing configuration with ngRoute
- Controllers and $scope
- Data binding with ng-model and ng-repeat
- Form validation with ng-show and form states
- CSS animations and transitions
- Responsive design with media queries

## Browser Compatibility

Works on all modern browsers that support AngularJS 1.x:
- Chrome
- Firefox
- Safari
- Edge

## License

MIT License - Feel free to use this project for learning purposes.
