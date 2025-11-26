# 🥊 Fight Odds MX

A modern, UFC-inspired web application for comparing real-time MMA fight odds from Mexico's top bookmakers. Built with Next.js, TypeScript, and Supabase.

![Fight Odds MX](public/images/fighter-left.jpg)

## ✨ Features

- **Real-Time Odds Comparison** - Compare odds from Bet365, Caliente, Codere, Playdoit, and Betboom
- **UFC-Inspired Design** - Premium dark theme with red/black/gold color scheme
- **Admin Panel** - Manage events and fights without touching code
- **Responsive Layout** - Works seamlessly on desktop and mobile
- **Smart Navigation** - Breadcrumb navigation for easy browsing
- **Best Odds Highlighting** - Automatically highlights the best odds for each fighter

## 🚀 Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database**: [Supabase](https://supabase.com/)
- **Odds API**: [The Odds API](https://the-odds-api.com/)
- **Deployment**: Vercel
- **Icons**: Lucide React

## 📋 Prerequisites

Before you begin, ensure you have:

- Node.js 18+ installed
- A [Supabase](https://supabase.com/) account (free tier works)
- An API key from [The Odds API](https://the-odds-api.com/) (free tier available)

## 🛠️ Installation

### 1. Clone the repository

```bash
git clone https://github.com/yourusername/mma-odds-aggregator.git
cd mma-odds-aggregator
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Copy the example environment file:

```bash
cp .env.example .env.local
```

Edit `.env.local` and add your credentials:

```env
# The Odds API
NEXT_PUBLIC_ODDS_API_KEY=your_odds_api_key
NEXT_PUBLIC_ODDS_API_HOST=https://api.the-odds-api.com/v4/sports

# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# Admin Password
ADMIN_PASSWORD=your_secure_password
```

### 4. Set up Supabase database

Run the following SQL in your Supabase SQL Editor:

```sql
-- Create events table
CREATE TABLE events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  date TIMESTAMPTZ NOT NULL,
  location TEXT,
  organization TEXT DEFAULT 'UFC',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create fights table
CREATE TABLE fights (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id UUID REFERENCES events(id) ON DELETE CASCADE,
  fighter_home TEXT NOT NULL,
  fighter_away TEXT NOT NULL,
  weight_class TEXT,
  is_title_fight BOOLEAN DEFAULT FALSE,
  is_main_event BOOLEAN DEFAULT FALSE,
  card_position INTEGER,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX idx_fights_event_id ON fights(event_id);
CREATE INDEX idx_events_date ON events(date);
```

### 5. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📱 Usage

### For Users

1. **Browse Events** - View upcoming MMA events grouped by date
2. **Select Event** - Click on an event to see all fights
3. **View Odds** - Click on a fight to compare odds from different bookmakers
4. **Find Best Odds** - Green highlights show the best odds for each fighter

### For Admins

1. Navigate to `/admin`
2. Enter your admin password
3. **Create Events** - Add upcoming UFC/MMA events
4. **Add Fights** - Add fights to each event with fighter names
5. **Manage** - Edit or delete events and fights as needed

The app will automatically fetch live odds for the fights you've added!

## 🎨 Design Features

- **Anton Font** - Bold, impactful typography for fighter names
- **Dynamic Backgrounds** - Fighter silhouettes on desktop
- **Glassmorphism** - Modern card designs with subtle transparency
- **Hover Effects** - Smooth transitions and micro-animations
- **Color Palette** - Red (#DC2626), Black (#000000), Gold accents
- **Bookmaker Logos** - Professional branding for each sportsbook

## 📁 Project Structure

```
mma-odds-aggregator/
├── public/
│   ├── images/          # Background images
│   └── logos/           # Bookmaker logos
├── src/
│   ├── app/
│   │   ├── admin/       # Admin panel pages
│   │   ├── api/         # API routes
│   │   ├── event/       # Event and fight pages
│   │   └── page.tsx     # Home page
│   ├── components/      # React components
│   ├── lib/             # Utilities and configs
│   ├── services/        # API and database services
│   └── types/           # TypeScript types
├── .env.example         # Environment variables template
├── .gitignore
├── package.json
└── README.md
```

## 🔧 Configuration

### Bookmakers

Edit `src/types/index.ts` to add or modify bookmakers:

```typescript
export const BOOKMAKERS_CONFIG = [
  { id: 'bet365', name: 'Bet365', url: 'https://www.bet365.mx/', logo: '/logos/bet365.png' },
  // Add more bookmakers...
];
```

### Styling

The app uses Tailwind CSS. Customize colors in `tailwind.config.ts`.

## 🚀 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy!

Vercel will automatically detect Next.js and configure everything.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- [The Odds API](https://the-odds-api.com/) for providing sports betting odds
- [Supabase](https://supabase.com/) for the database platform
- [Vercel](https://vercel.com/) for hosting
- UFC for design inspiration

## 📞 Support

For issues or questions, please open an issue on GitHub.

---

**Made with ❤️ for MMA fans and bettors in Mexico**
