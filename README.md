# QuestMaster - Gamified Productivity App

A personal gamified productivity web app that turns your daily work and study tasks into engaging quests with difficulty scores, timers, and rewards.

## Features

### Core Gameplay Loop
- **Plan a Quest** → Create tasks with difficulty scoring
- **Do a Focus Session** → Use the built-in timer to stay focused
- **Log Results** → Provide feedback to adjust difficulty
- **Get Rewards** → Earn XP, Coins, and Gems
- **Reflect** → Track progress and analytics

### Gamification Elements
- **Difficulty Scoring**: Dynamic difficulty based on time, effort, and context switching
- **XP & Leveling**: Experience points and level progression system
- **Currency System**: Coins for spending, Gems for rare achievements
- **Achievements**: Unlock badges and rewards for milestones
- **Streaks**: Track daily, weekly, and category-based streaks
- **Mastery Tracking**: Progress tracking by category

### Technical Features
- **Modern Stack**: Next.js 14, TypeScript, Tailwind CSS
- **Database**: Prisma ORM with SQLite
- **Responsive Design**: Works on desktop and mobile
- **Real-time Timer**: Focus session timer with pause/resume
- **Data Persistence**: All progress saved locally

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd gamification-web-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up the database**
   ```bash
   # Copy environment file
   cp env.example .env
   
   # Generate Prisma client
   npm run db:generate
   
   # Push database schema
   npm run db:push
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Database Management

```bash
# View database in Prisma Studio
npm run db:studio

# Reset database (if needed)
npx prisma db push --force-reset
```

## Usage

### Creating Your First Quest

1. Click "New Quest" on the dashboard
2. Fill in quest details:
   - **Title**: What you want to accomplish
   - **Description**: More details about the task
   - **Category**: Work, Study, Health, Creative, Personal, or Learning
   - **Planned Time**: How long you expect it to take (5-480 minutes)
   - **Effort Level**: How hard the task is (1-5 scale)
   - **Context Switching**: How much you'll need to switch contexts (1-5 scale)

3. The system automatically calculates a difficulty score based on your inputs

### Focus Sessions

1. Click "Start Focus Session" on any quest
2. Use the timer to stay focused:
   - **Start**: Begin your session
   - **Pause**: Take a break (time pauses)
   - **Resume**: Continue where you left off
   - **Stop**: End without completing
   - **Complete**: Mark as finished

3. After completing, provide feedback to help the system learn your preferences

### Earning Rewards

- **XP**: Earned based on difficulty and session duration
- **Coins**: Earned for completing sessions (spend in reward store)
- **Gems**: Rare currency for special achievements and streaks

### Tracking Progress

- **Dashboard**: Overview of your stats and active quests
- **Level Progress**: See your current level and XP progress
- **Category Mastery**: Track progress in different areas
- **Streaks**: Monitor your consistency

## Project Structure

```
src/
├── app/                 # Next.js app directory
│   ├── globals.css     # Global styles
│   ├── layout.tsx      # Root layout
│   └── page.tsx        # Dashboard page
├── components/         # React components
│   ├── QuestCard.tsx
│   ├── FocusSessionTimer.tsx
│   ├── CreateQuestDialog.tsx
│   ├── LevelProgress.tsx
│   └── StatsOverview.tsx
├── lib/               # Utilities and configuration
│   ├── types.ts       # TypeScript interfaces
│   ├── utils.ts       # Helper functions
│   ├── constants.ts   # Game constants
│   └── prisma.ts      # Database client
└── prisma/            # Database schema
    └── schema.prisma
```

## Customization

### Adding New Categories
Edit `src/lib/utils.ts` and add to `QUEST_CATEGORIES` array.

### Modifying Difficulty Calculation
Update the `calculateDifficultyScore` function in `src/lib/utils.ts`.

### Adding New Achievements
Add to the `ACHIEVEMENTS` array in `src/lib/constants.ts`.

### Styling
The app uses Tailwind CSS with custom game-themed classes. Modify `src/app/globals.css` for global styles.

## Future Features

- **Boss Fights**: Special challenging quests
- **Season Passes**: Time-limited progression systems
- **Social Features**: Share achievements (when made public)
- **AI Integration**: Smart quest suggestions
- **Mobile App**: React Native version
- **Data Export**: Export your progress data

## Contributing

This is a personal productivity app, but feel free to fork and customize for your own use!

## License

MIT License - feel free to use this project for your own productivity needs.

---

**Happy Questing! 🎮✨**
