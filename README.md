# 🌍 EcoImpact - Innovative Waste Management System

Transform waste into impact. A futuristic, gamified waste management platform that treats waste as **data**, **value**, and **currency**.

## ✨ What Makes This Innovative

### 🔐 Impact-Based Authentication
- **GreenScore Login**: Passwordless authentication for users with 500+ GreenScore
- **Smart Multi-Method Login**: QR codes, OTP, Campus ID, or traditional email
- **QR Scan from Smart Dustbins**: Instant authentication via IoT integration
- **Role-Based Access**: Citizen, Campus/Society, Recycler/Vendor, Municipality

### 🎮 Gamification First
- **No Boring Dashboards**: Immediate impact visualization
- **Real-Time Metrics**: Waste diverted, GreenScore, streaks
- **Level System**: Eco Newbie → Green Starter → Eco Warrior → Green Champion → Planet Protector
- **Badges & Achievements**: Unlock rewards for sustainable behavior
- **Streak Tracking**: Build habits with daily engagement

### 🤖 AI Personalization
- **Adaptive First-Login Question**: "What type of waste do you mostly generate?"
- **Dynamic UI Customization**: Interface adapts based on your waste profile
- **Personalized Tips**: Relevant recycling guidance for your waste type
- **Smart Recommendations**: AI-driven insights for behavior change

### 🔗 Blockchain-Ready Architecture
- **Transparent Recycling Credits**: Verifiable impact tracking
- **Future-Proof Design**: Ready for blockchain integration
- **Waste as Currency**: Convert environmental impact into tangible value

## 🚀 Tech Stack

- **Frontend**: Next.js 14, TypeScript, Tailwind CSS, Framer Motion
- **Backend**: Next.js API Routes, Prisma ORM
- **Database**: MongoDB (via Prisma)
- **Authentication**: JWT, bcrypt
- **Animations**: Framer Motion for smooth UX

## 📦 Installation

1. **Install Dependencies**
\`\`\`bash
npm install
\`\`\`

2. **Set Up Environment Variables**
Create a \`.env\` file (or copy from \`.env.example\`):
\`\`\`env
DATABASE_URL="mongodb://localhost:27017/waste-management"
JWT_SECRET="your-super-secret-jwt-key"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
\`\`\`

3. **Set Up MongoDB**
- Install MongoDB locally or use MongoDB Atlas
- Update \`DATABASE_URL\` in \`.env\`

4. **Initialize Database**
\`\`\`bash
npx prisma generate
npx prisma db push
\`\`\`

5. **Run Development Server**
\`\`\`bash
npm run dev
\`\`\`

6. **Open Application**
Navigate to [http://localhost:3000](http://localhost:3000)

## 🎯 Features

### Authentication Flow
1. **Role Selection**: Choose from 4 interactive role cards
2. **Smart Login**: Select your preferred authentication method
3. **AI Personalization**: Answer one adaptive question
4. **Impact Dashboard**: See your gamified impact immediately

### User Roles

#### 🌍 Citizen
- Track personal waste impact
- Earn GreenScore and badges
- Unlock rewards and achievements
- Build daily streaks

#### 🏢 Campus / Society
- Manage community-wide waste
- View collective impact
- Access leaderboards
- Earn bulk rewards

#### ♻️ Recycler / Vendor
- Access waste streams
- Receive verified credits
- Business analytics
- Impact reporting

#### 🏛️ Municipality
- Real-time city monitoring
- Policy insights dashboard
- Impact reporting tools
- Data-driven decisions

## 🗄️ Database Schema

### User Model
- Role-based access (Citizen, Campus, Recycler, Municipality)
- GreenScore tracking
- Level progression system
- Streak counter
- Waste type preference

### Session Model
- JWT token management
- Secure authentication
- 7-day expiration

### WasteBehavior Model
- Track waste submissions
- Calculate diverted waste
- Points and rewards
- Timestamp tracking

### Badge Model
- Achievement system
- Icon and description
- Earned date tracking

### RecyclingCredit Model
- Blockchain-ready structure
- Transaction hash support
- Verification status
- Weight-based credits

## 🎨 Design Philosophy

### Why This Is Better Than Traditional Systems

| Traditional Systems | EcoImpact |
|-------------------|-----------|
| Focus on awareness | Focus on behavior change |
| Static forms and tables | Dynamic, game-like experience |
| Email/password gates | Multiple smart entry points |
| Boring dashboards | Immediate impact visualization |
| Manual data entry | IoT integration (QR codes) |
| Generic experience | AI-personalized interface |

### Color Palette
- **Primary**: Eco Green (#00a88e to #1abba1)
- **Background**: Dark gradient (gray-900 to eco-900)
- **Accents**: Level-based colors (green, blue, purple, yellow)
- **Impact**: Gold, Silver, Bronze for achievements

## 🔮 Future Enhancements

- [ ] Blockchain integration for recycling credits
- [ ] Real-time QR scanning with camera API
- [ ] SMS OTP integration (Twilio)
- [ ] Campus ID card scanning
- [ ] IoT smart dustbin integration
- [ ] Mobile app (React Native)
- [ ] Social features and leaderboards
- [ ] Marketplace for recycling credits
- [ ] AR waste sorting guide
- [ ] Community challenges and events

## 📱 API Endpoints

### Authentication
- `POST /api/auth/register` - Create new user account
- `POST /api/auth/login` - Multi-method login

### User Data
- `GET /api/user/impact` - Fetch impact metrics (requires auth)

## 🤝 Contributing

This is an innovative waste management solution designed to drive real behavior change through gamification and AI personalization.

## 📄 License

MIT License - Feel free to use this for environmental good!

---

**Built with 💚 for a sustainable future**

*Waste is not waste—it's data, value, and currency.*
