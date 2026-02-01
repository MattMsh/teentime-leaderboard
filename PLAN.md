# Teen Time Rating - Leaderboard Website

## Stack
- **Next.js 16** (App Router) - static site with API route
- **Tailwind CSS v4** - styling
- **shadcn/ui** - UI components
- **Google Sheets API** - data source
- **Vercel** - deployment (optional)

## Architecture

```
src/
├── app/
│   ├── page.tsx          # Main leaderboard page
│   ├── layout.tsx        # Root layout, fonts, metadata
│   ├── globals.css       # Tailwind + custom vars
│   └── api/
│       └── players/route.ts  # Fetch from Google Sheets
├── components/
│   ├── ui/               # shadcn components (Button, Card, Dialog, etc.)
│   ├── Leaderboard.tsx   # Main component
│   ├── PlayerRow.tsx     # Single player row
│   └── MedalBadge.tsx    # Gold/Silver/Bronze badges
└── lib/
    └── sheets.ts         # Google Sheets client
```

## Color Palette (Purple Theme)
| Role       | Color     | Hex       |
|------------|-----------|-----------|
| Primary    | Purple    | #7C3AED   |
| Secondary  | Violet    | #8B5CF6   |
| Accent     | Lavender  | #C4B5FD   |
| Background | Dark      | #1E1B2E   |
| Surface    | Card      | #2D2640   |
| Text       | Light     | #F5F3FF   |
| Gold       | Medal     | #FFD700   |
| Silver     | Medal     | #C0C0C0   |
| Bronze     | Medal     | #CD7F32   |

## Features
1. **Leaderboard display** - top 10 visible by default
2. **Medal highlights** - positions 1-3 with gold/silver/bronze
3. **Expand button** - "Show All" reveals full list
4. **Auto-sync** - fetch from Google Sheets on page load
5. **Responsive** - mobile-first design

## Google Sheets Setup
- Sheet columns: `Name | Score`
- Enable Google Sheets API in Cloud Console
- Create service account + download JSON key
- Share sheet with service account email

## Data Refresh
- Auto-refresh every 60 seconds (client-side polling)

## Typography
- Font: **Geist** (via next/font)

## Implementation Steps

### Phase 1: Project Setup
- [ ] Init Next.js with Tailwind
- [ ] Setup folder structure
- [ ] Configure color palette in tailwind.config

### Phase 2: Google Sheets Integration
- [ ] Setup Google Cloud project
- [ ] Create API route to fetch sheet data
- [ ] Parse and transform data

### Phase 3: UI Components
- [ ] Build Leaderboard component
- [ ] Build PlayerRow with medal logic
- [ ] Add expand/collapse functionality
- [ ] Apply purple theme styling

### Phase 4: Polish
- [ ] Add loading states
- [ ] Add animations
- [ ] Responsive tweaks
- [ ] Deploy

## Agent Delegation
| Task | Agent |
|------|-------|
| UI components, React code | frontend-developer |
| API route, sheets integration | typescript-pro |
| Design refinement | ui-ux-designer |
| Deployment setup | deployment-engineer |

## Resolved
- ✓ Google Cloud project exists
- ✓ Columns: Name, Score
- ✓ Auto-refresh every 60s
- ✓ No avatars
- ✓ Font: Geist
