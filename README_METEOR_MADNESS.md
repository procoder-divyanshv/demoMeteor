# Meteor Madness - NASA Space Apps Challenge

An interactive web application for planetary defense and near-Earth object (NEO) tracking, built for the NASA Space Apps Challenge.

## 🌟 Features

### 1. **Enhanced Globe Visualization & Hazard Mapping**
- Interactive 3D Earth globe with Three.js
- Real-time hazard zone visualization
- Risk level indicators (High, Medium, Low)
- Impact probability calculations
- Recent fireball event overlays from NASA data

### 2. **Real-time Alert System**
- Priority-based alerts (Critical, Warning, Info)
- SMS integration framework
- Automatic threat assessment
- Action-required notifications
- Alert history and tracking

### 3. **Mitigation Modeling System**
- Multiple deflection strategies:
  - Kinetic Impactor (DART-proven)
  - Nuclear Deflection
  - Gravity Tractor
  - Solar Sail
  - Ion Beam Shepherd
- Success probability calculations
- Cost and timeline estimates
- Resource allocation planning
- Evacuation planning integration

### 4. **Communication Hub**
- Space asset tracking (LEO, MEO, GEO, HEO orbits)
- Ground station network status
- Emergency service integration
- Public broadcast channel management
- Real-time system health monitoring

### 5. **Educational Module**
- Historical impact events database:
  - Tunguska Event (1908)
  - Chelyabinsk Meteor (2013)
  - Chicxulub Impact (K-Pg Extinction)
  - Barringer Crater
  - And more...
- Interactive simulations (coming soon)
- Learning modules (coming soon)
- Detailed event analysis and scientific importance

### 6. **NASA API Integration**
- Near-Earth Object Web Service (NeoWs)
- Fireball API
- Close Approach Data (CAD)
- Small-Body Database (SBDB)
- Real-time data updates

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/phipiwave/demoMeteor.git
cd demoMeteor
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.local.example .env.local
```

4. Get a NASA API key (free):
   - Visit https://api.nasa.gov/
   - Register for a free API key
   - Add it to your `.env.local` file

5. Run the development server:
```bash
npm run dev
```

6. Open your browser:
```
http://localhost:9002
```

7. Navigate to Meteor Madness:
   - Click the "Meteor Madness Dashboard" button on the home page
   - Or go directly to: http://localhost:9002/meteor-madness

## 📱 Usage

### Main Dashboard
The main dashboard provides an overview of:
- Current threat level assessment
- Active hazard zones on globe
- Recent alerts and notifications
- Quick statistics (NEOs tracked, active alerts, etc.)

### Globe View
- **Rotate**: Click and drag
- **Zoom**: Scroll or pinch
- **Select Zone**: Click on hazard markers
- **Toggle Fireballs**: Use the button to show/hide recent fireball events

### Alert System
- View all active alerts
- Filter by priority level
- Dismiss resolved alerts
- Action-required notifications

### Mitigation Strategies
- Browse available deflection methods
- Compare success probabilities and costs
- View detailed mission timelines
- Analyze resource requirements

### Communication Hub
- Monitor space assets
- Check ground station status
- Access emergency services
- View broadcast channels

### Education Center
- Explore historical impact events
- Learn about planetary defense
- Access interactive content

## 🛠️ Technology Stack

- **Framework**: Next.js 15.3.3 (React 18.3.1)
- **Language**: TypeScript
- **3D Graphics**: Three.js
- **UI Components**: Radix UI, shadcn/ui
- **Styling**: Tailwind CSS
- **Animation**: Framer Motion
- **Data Sources**: NASA Open APIs

## 📊 Data Sources

### NASA APIs
- **NeoWs**: Near-Earth Object tracking
- **Fireball**: Atmospheric entry events
- **CAD**: Close approach data
- **SBDB**: Small-body database

### Historical Data
- Verified impact events
- Scientific research papers
- Space agency archives

## 🎯 Key Components

### TypeScript Interfaces
All major systems are fully typed with comprehensive interfaces:
- `HazardZone`: Risk assessment and location data
- `AlertSystem`: Multi-level notification framework
- `MitigationStrategy`: Deflection method specifications
- `CommunicationSystem`: Asset and network tracking
- `EducationalContent`: Historical and learning data

### Component Architecture
- **earth-globe.tsx**: 3D visualization with Three.js
- **alert-system.tsx**: Real-time notification management
- **mitigation-panel.tsx**: Strategy analysis and planning
- **communication-hub.tsx**: Network status monitoring
- **educational-module.tsx**: Learning and history exploration

## 🔮 Future Enhancements

- [ ] Real-time trajectory calculations
- [ ] Machine learning impact predictions
- [ ] Multi-language support
- [ ] Mobile app version
- [ ] VR/AR visualization modes
- [ ] Integration with more space agencies (ESA, JAXA, etc.)
- [ ] Public API for third-party integrations
- [ ] Advanced simulation scenarios
- [ ] Social media alert integration

## 📄 License

This project is part of the NASA Space Apps Challenge.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Contact

For questions or feedback, please open an issue on GitHub.

## 🙏 Acknowledgments

- NASA for providing open APIs and data
- Space Apps Challenge organizers
- The planetary defense community
- Open source contributors

---

**Built for NASA Space Apps Challenge 2024**

*Protecting Earth, One Asteroid at a Time* 🌍🛡️☄️
