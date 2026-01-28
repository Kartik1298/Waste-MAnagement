# 🚀 Quick Setup Guide

## Prerequisites
- Node.js 18+ installed
- MongoDB installed and running

## Step-by-Step Setup

### 1. Install Dependencies
\`\`\`bash
npm install
\`\`\`

### 2. Create Environment File
Create a file named \`.env\` in the project root with:
\`\`\`env
DATABASE_URL="mongodb://localhost:27017/waste-management"
JWT_SECRET="your-super-secret-jwt-key-change-this"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
\`\`\`

**Important**: Replace \`JWT_SECRET\` with a secure random string in production!

### 3. Start MongoDB
Make sure MongoDB is running on your system:

**Windows:**
\`\`\`bash
# If MongoDB is installed as a service
net start MongoDB

# Or run manually
mongod
\`\`\`

**Mac/Linux:**
\`\`\`bash
# If installed via Homebrew (Mac)
brew services start mongodb-community

# Or run manually
mongod
\`\`\`

**Using MongoDB Atlas (Cloud):**
1. Create a free cluster at [mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Get your connection string
3. Update \`DATABASE_URL\` in \`.env\`:
   \`\`\`
   DATABASE_URL="mongodb+srv://username:password@cluster.mongodb.net/waste-management"
   \`\`\`

### 4. Initialize Database
\`\`\`bash
npx prisma generate
npx prisma db push
\`\`\`

### 5. Run Development Server
\`\`\`bash
npm run dev
\`\`\`

### 6. Open Application
Navigate to [http://localhost:3000](http://localhost:3000)

## 🎉 You're Ready!

You should now see the innovative authentication interface with:
- ✅ Animated role selection cards
- ✅ Smart login methods
- ✅ AI personalization question
- ✅ Gamified impact dashboard

## Troubleshooting

### Error: "Can't reach database server"
- Make sure MongoDB is running
- Check your \`DATABASE_URL\` in \`.env\`
- For MongoDB Atlas, ensure your IP is whitelisted

### Error: "JWT_SECRET is not defined"
- Create the \`.env\` file as shown in Step 2
- Restart the development server

### Port 3000 already in use
\`\`\`bash
# Use a different port
npm run dev -- -p 3001
\`\`\`

## Next Steps

1. **Test the Flow**: Go through the complete authentication process
2. **Explore Roles**: Try different role selections
3. **Check Dashboard**: See the gamified impact screen
4. **Customize**: Modify colors, add features, integrate real IoT devices!

---

Need help? Check the main [README.md](./README.md) for detailed documentation.
