# Global Finder: Explore Countries Worldwide

A comprehensive, modern web application built with Next.js 15 that provides detailed information about countries worldwide, including real-time weather data, currency conversion, interactive comparisons, and much more.

## 🌟 Features

### Core Features
- **🔍 Smart Search**: Real-time country search with autocomplete functionality
- **🌍 Country Details**: Comprehensive country information with weather integration
- **⚖️ Country Comparison**: Side-by-side comparison of multiple countries
- **❤️ Favorites System**: Save and manage favorite countries with localStorage persistence
- **📍 Location Finder**: IP-based geolocation with weather data
- **🌓 Theme Toggle**: Seamless dark/light mode switching
- **📱 Responsive Design**: Optimized for all devices and screen sizes

### Interactive Tools
- **💱 Currency Converter**: Real-time currency exchange rates
- **📏 Distance Calculator**: Calculate distances between geographical coordinates
- **🌡️ Temperature Converter**: Convert between Celsius, Fahrenheit, and Kelvin
- **🕐 Timezone Converter**: Convert time between different timezones

### Technical Features
- **⚡ Performance Optimized**: Lazy loading, image optimization, and code splitting
- **🎨 Modern UI/UX**: Professional design with smooth animations and micro-interactions
- **♿ Accessibility**: WCAG 2.1 AA compliant with screen reader support
- **🔒 Security**: Secure headers and best practices implemented
- **📊 SEO Optimized**: Rich metadata and structured data for search engines
- **🚀 PWA Ready**: Web app manifest and offline capabilities

## 🛠️ Technology Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **State Management**: React Hooks & Context API
- **Data Sources**: 
  - REST Countries API
  - OpenWeatherMap API
  - IP Geolocation API
  - Exchange Rates API

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd global-finder
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env.local` file in the root directory:
   ```env
   # Optional: Add API keys for enhanced functionality
   NEXT_PUBLIC_WEATHER_API_KEY=your_openweather_api_key
   NEXT_PUBLIC_NEWS_API_KEY=your_news_api_key
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Building for Production

```bash
# Build the application
npm run build

# Start the production server
npm start
```

## 📁 Project Structure

```
global-finder/
├── public/                 # Static assets
│   ├── img-1.png          # Hero globe image
│   ├── logo.png           # Application logo
│   └── manifest.json      # PWA manifest
├── src/
│   ├── app/               # Next.js App Router pages
│   │   ├── country/[name] # Dynamic country pages
│   │   ├── search/        # Country search page
│   │   ├── compare/       # Country comparison
│   │   ├── tools/         # Interactive tools
│   │   ├── favorites/     # Favorites management
│   │   └── location/      # Location finder
│   ├── components/        # Reusable components
│   │   ├── ui/           # UI components
│   │   ├── layout/       # Layout components
│   │   └── features/     # Feature-specific components
│   ├── contexts/         # React contexts
│   ├── hooks/            # Custom React hooks
│   ├── lib/              # Utility libraries
│   └── types/            # TypeScript type definitions
├── tailwind.config.js    # Tailwind CSS configuration
├── next.config.js        # Next.js configuration
└── package.json          # Project dependencies
```

## 🎨 Design System

### Color Palette
- **Primary**: Blue (#3B82F6) to Purple (#8B5CF6) gradient
- **Secondary**: Gray scale for text and backgrounds
- **Accent**: Green (#10B981), Red (#EF4444), Yellow (#F59E0B)

### Typography
- **Font Family**: Poppins (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700
- **Responsive scaling**: Mobile-first approach

### Components
- **Buttons**: Multiple variants (primary, secondary, outline)
- **Cards**: Glassmorphism effects with shadows
- **Forms**: Consistent styling with focus states
- **Navigation**: Responsive header with mobile menu

## 🌐 API Integration

### REST Countries API
- **Endpoint**: `https://restcountries.com/v3.1/`
- **Usage**: Country data, flags, demographics
- **Rate Limit**: No authentication required

### Weather API Integration
- **Service**: OpenWeatherMap (optional)
- **Features**: Current weather for capital cities
- **Fallback**: Mock data when API key not provided

### Currency Exchange
- **Service**: Exchange Rates API
- **Features**: Real-time currency conversion
- **Caching**: 5-minute cache for performance

## 📱 Responsive Design

### Breakpoints
- **Mobile**: 320px - 768px
- **Tablet**: 768px - 1024px
- **Desktop**: 1024px+

### Features
- Touch-friendly interface on mobile
- Optimized layouts for all screen sizes
- Progressive enhancement
- Accessible navigation patterns

## ♿ Accessibility Features

- **Keyboard Navigation**: Full keyboard support
- **Screen Readers**: ARIA labels and semantic HTML
- **Color Contrast**: WCAG AA compliant
- **Focus Management**: Visible focus indicators
- **Alternative Text**: Comprehensive image descriptions

## 🔧 Performance Optimizations

- **Code Splitting**: Automatic route-based splitting
- **Image Optimization**: Next.js Image component with lazy loading
- **Bundle Analysis**: Optimized chunk sizes
- **Caching**: Strategic API response caching
- **Compression**: Gzip compression enabled

## 🚀 Deployment

The application is optimized for deployment on various platforms:

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Deploy the .next folder
```

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## 🧪 Testing

### Manual Testing Checklist
- [ ] Search functionality works across all countries
- [ ] Country details load with weather data
- [ ] Favorites system persists across sessions
- [ ] Theme toggle works correctly
- [ ] All tools calculate correctly
- [ ] Responsive design on mobile/tablet
- [ ] Accessibility with keyboard navigation

### Performance Testing
- [ ] Lighthouse score > 90
- [ ] First Contentful Paint < 2s
- [ ] Largest Contentful Paint < 2.5s
- [ ] Cumulative Layout Shift < 0.1

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **REST Countries API** for comprehensive country data
- **OpenWeatherMap** for weather information
- **Lucide React** for beautiful icons
- **Tailwind CSS** for utility-first styling
- **Framer Motion** for smooth animations

## 📞 Support

For support, email support@globalfinder.com or create an issue in the GitHub repository.

---

**Global Finder** - Your gateway to exploring countries worldwide! 🌍✨

