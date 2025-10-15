# 🎮 Simon Pro - The Ultimate Memory Game

[![Angular](https://img.shields.io/badge/Angular-17+-red.svg)](https://angular.io/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-blue.svg)](https://www.typescriptlang.org/)
[![CSS3](https://img.shields.io/badge/CSS3-3.0+-1572B6.svg)](https://www.w3.org/Style/CSS/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

A modern, professional implementation of the classic Simon Says memory game built with Angular. Features an elegant black and gold design, smooth animations, and immersive sound effects.

## ✨ Features

### 🎯 Core Gameplay
- **Classic Simon Says mechanics** - Repeat the sequence of colors and sounds
- **Progressive difficulty** - Each level adds one more color to the sequence
- **Real-time scoring system** - Earn points based on your level progression
- **High score tracking** - Your best score is automatically saved locally
- **Sound effects** - Unique musical tones for each color using Web Audio API

### 🎨 Design & User Experience
- **Elegant Black & Gold theme** - Professional and luxurious appearance
- **Responsive design** - Perfect experience on desktop, tablet, and mobile
- **Smooth animations** - Polished transitions and hover effects
- **Custom logo integration** - Professional branding throughout
- **Accessibility features** - Keyboard navigation and screen reader support

### 🏗️ Technical Features
- **100% Angular, HTML, and CSS** - No external frameworks or libraries
- **Component-based architecture** - Clean, maintainable code structure
- **TypeScript** - Type-safe development with modern JavaScript features
- **Web Audio API** - Real-time sound synthesis for game audio
- **Local Storage** - Persistent high score tracking
- **SEO optimized** - Meta tags and semantic HTML structure

## 🚀 Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm (version 8 or higher)
- Angular CLI (version 17 or higher)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/FrancoVivass/SIMONDICE.git
   cd SIMONDICE
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   ng serve
   ```

4. **Open your browser**
   Navigate to `http://localhost:4200/` to see the application.

### Building for Production

```bash
ng build --configuration production
```

The build artifacts will be stored in the `dist/` directory.

## 🎮 How to Play

1. **Start the Game** - Click "Iniciar Juego" (Start Game) on the Classic Mode
2. **Watch the Sequence** - Observe the colors and listen to the sounds
3. **Repeat the Pattern** - Click the colors in the same order
4. **Progress Through Levels** - Each successful round adds another color
5. **Beat Your High Score** - Try to reach the highest level possible!

### Game Modes

- **🎯 Classic Mode** - The traditional Simon Says experience (Available)
- **⚡ Fast Mode** - Faster sequences for experienced players (Coming Soon)
- **♾️ Infinite Mode** - Unlimited levels challenge (Coming Soon)

## 🏗️ Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── header/          # Navigation header with logo
│   │   ├── footer/          # Detailed footer with game info
│   │   ├── menu/            # Main menu with game modes
│   │   └── simon-classic/   # Core game component
│   ├── assets/              # Static assets (logo, images)
│   └── ...
├── assets/                  # Global assets
└── styles.css              # Global styles and theme
```

## 🎨 Design System

### Color Palette
- **Primary Black**: `#000000` - Main background
- **Secondary Black**: `#1a1a1a` - Card backgrounds
- **Gold Primary**: `#ffd700` - Accent color and highlights
- **Gold Secondary**: `#ffed4e` - Button gradients
- **White**: `#ffffff` - Text and borders

### Typography
- **Font Family**: Poppins (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700
- **Responsive scaling** for different screen sizes

### Components
- **Cards**: Rounded corners with subtle shadows
- **Buttons**: Gradient backgrounds with hover effects
- **Animations**: Smooth transitions and glow effects
- **Responsive Grid**: Adaptive layouts for all devices

## 🔧 Development

### Available Scripts

```bash
# Development server
ng serve

# Build for production
ng build

# Run unit tests
ng test

# Run linting
ng lint

# Generate new component
ng generate component component-name
```

### Code Style
- **TypeScript strict mode** enabled
- **ESLint** configuration for code quality
- **Prettier** for consistent formatting
- **Component-based architecture** following Angular best practices

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Franco Vivass**
- GitHub: [@FrancoVivass](https://github.com/FrancoVivass)
- Project: [Simon Pro](https://github.com/FrancoVivass/SIMONDICE)

## 🙏 Acknowledgments

- **Angular Team** - For the amazing framework
- **Google Fonts** - For the Poppins font family
- **Web Audio API** - For real-time sound synthesis
- **Simon Says** - The original game that inspired this project

## 📊 Project Stats

- **Lines of Code**: 1000+
- **Components**: 4 main components
- **Responsive Breakpoints**: 3 (Desktop, Tablet, Mobile)
- **Game Features**: 5 core features
- **Browser Compatibility**: 95%+

---

<div align="center">

**🎮 Ready to test your memory? [Play Simon Pro Now!](https://github.com/FrancoVivass/SIMONDICE) 🎮**

Made with ❤️ and Angular

</div>