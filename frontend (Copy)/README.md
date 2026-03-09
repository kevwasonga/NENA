# NENA Frontend Documentation

## Overview

The NENA frontend is a React-based social media platform with features including:
- TikTok-style swipe feed
- Video conferencing (WebRTC)
- Messaging with E2EE
- Podcasts
- Calendar/Events
- Analytics
- User profiles

## Project Structure

```
frontend/
├── src/
│   ├── pages/              # Main page components
│   │   ├── HomePage.jsx           # Main feed with swipe navigation
│   │   ├── Discover.jsx           # Search & discovery
│   │   ├── MessagesPage.jsx       # Chat/messaging
│   │   ├── ProfilePage.jsx        # User profiles
│   │   ├── RoomPage.jsx           # Video conferencing
│   │   ├── Rooms.jsx              # Room listing
│   │   ├── SettingsPage.jsx       # User settings
│   │   ├── PodcastPage.jsx        # Podcast streaming
│   │   ├── LandingPage.jsx        # Landing page
│   │   └── StudyPage.jsx          # Study features
│   │
│   ├── components/         # Reusable components
│   │   ├── calendar/            # Calendar components
│   │   ├── analytics/           # Analytics charts
│   │   ├── podcast/              # Podcast player UI
│   │   ├── room/                 # Room components
│   │   ├── messages/             # Message components
│   │   ├── profile/              # Profile components
│   │   ├── layout/               # Layout components
│   │   ├── modals/               # Modal dialogs
│   │   └── common/               # Common UI components
│   │
│   ├── services/           # API service layer
│   │   ├── post.service.js      # Post CRUD
│   │   ├── user.service.js      # User operations
│   │   ├── roomService.js       # Room management
│   │   ├── chatService.js       # Messaging
│   │   ├── podcast.service.js   # Podcast API
│   │   ├── calendar.service.js  # Calendar events
│   │   ├── callService.js       # WebRTC calls
│   │   └── webRTCService.js     # WebRTC management
│   │
│   ├── contexts/           # React Context providers
│   │   ├── AuthContext.jsx      # Authentication state
│   │   ├── NotificationContext.jsx  # Notifications
│   │   └── SnackbarContext.jsx  # Toast messages
│   │
│   ├── layout/             # Layout components
│   │   ├── MainLayout.jsx      # Main app layout with routing
│   │   ├── FeedControlNav.jsx  # Sidebar navigation
│   │   └── SplashScreen/        # Splash animation
│   │
│   ├── feed/               # Feed components
│   │   ├── ActivityFeed.jsx    # Post feed
│   │   ├── PostCard.jsx        # Individual post
│   │   ├── CreatePost.jsx      # Post creation
│   │   └── Comment.jsx         # Comments
│   │
│   ├── rooms/              # Room components (video conf)
│   │   ├── RoomPage.jsx        # Main room page
│   │   ├── Chat.jsx            # Room chat
│   │   ├── Polls.jsx           # Live polls
│   │   ├── Reactions.jsx       # Emoji reactions
│   │   ├── ControlsBar.jsx     # Media controls
│   │   └── ParticipantTile.jsx # Video tile
│   │
│   ├── discover/           # Discover components
│   │   ├── DiscoverPage.jsx   # Main discover page
│   │   └── SearchResults.jsx  # Search results
│   │
│   ├── analytics/         # Analytics components
│   │   ├── AnalyticsDashboard.jsx
│   │   ├── AdvocacyImpactMatrix.jsx
│   │   └── UserEngagementChart.jsx
│   │
│   ├── hooks/             # Custom React hooks
│   ├── utils/             # Utility functions
│   ├── theme/             # Theme configuration
│   └── index.jsx          # App entry point
│
├── public/                # Static assets
├── package.json           # Dependencies
└── vite.config.js         # Vite configuration
```

## How It Works

### 1. App Entry Point (`index.jsx`)

The app starts by wrapping everything in:
- `ThemeProvider` - Material-UI theming (dark mode)
- `AuthProvider` - Authentication state management
- `Router` - React Router for navigation

Routes are defined in `MainLayout.jsx`:
- `/` - Landing page
- `/login`, `/signup` - Authentication
- `/home` - Main feed
- `/discover` - Search & discovery
- `/messages` - Chat
- `/profile/:userId` - User profiles
- `/rooms` - Room listing
- `/room/:roomId` - Video conference
- `/podcasts` - Podcast page
- `/user/:userId/settings` - Settings

### 2. Authentication (`AuthContext.jsx`)

- Manages user login state
- Stores JWT tokens
- Provides `useAuth` hook for components
- Handles logout functionality

### 3. Home Page (Feed)

The HomePage displays a TikTok-style vertical feed:
- **Swipe Navigation**: Touch gestures to navigate posts
- **Feed Types**: "For You" (algorithmic) vs "Following" feeds
- **Hashtag Filtering**: Filter posts by hashtag
- **Post Actions**: Like, comment, share, report
- **Create Post**: Modal for creating new posts with media

### 4. Discover Page

Search interface with tabs:
- Users - Find other users
- Posts - Search post content
- Hashtags - Browse trending topics
- Rooms - Find community rooms

### 5. Room/Video Conferencing

Real-time video conferencing features:
- **WebRTC**: Peer-to-peer video/audio
- **Chat**: Real-time messaging within rooms
- **Polls**: Live polling during calls
- **Reactions**: Emoji reactions
- **Screen Sharing**: Share screen with participants
- **Host Controls**: Mute, kick, promote to host

### 6. Messaging

End-to-end encrypted messaging:
- **Conversations**: One-on-one chats
- **Real-time**: WebSocket-based updates
- **E2EE**: Encryption using TweetNaCl
- **Voice/Video Calls**: WebRTC calls from chat

### 7. Profile Page

User profile display:
- User info (avatar, bio, stats)
- Followers/Following lists
- User's posts and podcasts
- Analytics dashboard
- Calendar view

### 8. Podcasts

Podcast streaming platform:
- Discovery of podcasts
- Episode playback
- Comments and social features
- Create podcasts (for creators)

### 9. Calendar

Event scheduling:
- Create events with collaborators
- Conflict detection
- Event invitations

### 10. Analytics

User engagement analytics:
- Advocacy impact matrix
- User engagement charts
- Post performance metrics

## Running the Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend runs on `http://localhost:5173` by default.

## API Integration

All API calls go through services in `/src/services/`:
- Uses Axios for HTTP requests
- JWT token authentication
- WebSocket for real-time features

## Dependencies

- **React 18** - UI framework
- **React Router** - Navigation
- **Material-UI** - UI components
- **Styled-components** - CSS-in-JS
- **Socket.io-client** - WebSocket
- **Recharts** - Charts
- **React Big Calendar** - Calendar

## Environment Variables

Create `.env` file:
```
VITE_API_URL=http://localhost:8000
VITE_WS_URL=ws://localhost:8080
```
