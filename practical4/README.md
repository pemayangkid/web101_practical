# TikTok Clone — Frontend to Backend Integration

> Connecting the Next.js TikTok frontend to an Express.js backend with JWT authentication, real video feeds, social interactions, and user discovery.

---

## Project Overview

This practical extends the TikTok clone frontend by wiring it up to a live Express.js backend. It implements JWT-based user authentication, replaces all mock data with real API calls, adds video interactions (likes and comments), and introduces social features including following users and viewing a personalized feed.

---

## Technology Stack

| Category | Technology |
|---|---|
| **Frontend Framework** | Next.js (App Router) |
| **Language** | JavaScript (JSX) |
| **HTTP Client** | axios |
| **Authentication** | JWT (JSON Web Tokens) + jwt-decode |
| **Auth State** | React Context API |
| **Toast Notifications** | react-hot-toast |
| **Form Handling** | React Hook Form |
| **Backend** | Express.js |
| **ORM** | Prisma |
| **Styling** | Tailwind CSS |

---

## Setup Instructions

### 1. Clone the repositories
# Frontend
git clone https://github.com/syangche/TikTok_Frontend.git
cd TikTok_Frontend

# Backend (separate terminal)
git clone https://github.com/syangche/TikTok_Server.git
cd TikTok_Server

### 2. Install frontend dependencies
npm install axios jwt-decode react-hot-toast

### 3. Configure environment variables

Create `.env.local` in the root of your frontend project:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

### 4. Start the backend server

# In the TikTok_Server directory
npm install
npm run dev

### 5. Start the frontend

# In the TikTok_Frontend directory
npm run dev

### 6. Open in your browser
http://localhost:3000

---

## Application Structure
src/
├── app/
│   ├── layout.js                      # Wraps app with AuthProvider
│   ├── page.js                        # For You video feed
│   ├── following/
│   │   └── page.jsx                   # Personalized feed from followed users
│   ├── explore-users/
│   │   └── page.jsx                   # User discovery page
│   ├── upload/
│   │   └── page.jsx                   # Video upload page
│   └── profile/
│       └── [userId]/
│           └── page.jsx               # Dynamic user profile page
├── components/
│   ├── layout/
│   │   └── MainLayout.jsx             # Sidebar with auth-aware navigation
│   ├── auth/
│   │   ├── AuthForms.jsx              # Login and signup forms
│   │   └── AuthModal.jsx             # Modal wrapper for auth forms
│   └── ui/
│       ├── Modal.jsx                  # Reusable modal component
│       ├── VideoCard.jsx              # Video card with real data & interactions
│       └── VideoFeed.jsx             # Feed fetching real API data
├── contexts/
│   └── authContext.jsx                # Global authentication state
├── services/
│   ├── videoService.js               # Video API call functions
│   └── userService.js                # User API call functions
└── lib/
    └── api-config.js                  # Axios instance with interceptors

---

## Key Components & Files

### `src/lib/api-config.js`
**Purpose:** Centralized Axios instance for all API communication.  
**Implements:** Base URL configuration, request interceptors to attach JWT tokens, and global error response handling.

### `src/contexts/authContext.jsx`
**Purpose:** Global authentication state available throughout the app.  
**Implements:** User login/logout, token storage in `localStorage`, JWT decoding, and context provider wrapping the app.

### `src/components/auth/AuthForms.jsx`
**Purpose:** Login and signup form components with input validation.  
**Implements:** React Hook Form registration, error messages, and submission handlers.

### `src/components/auth/AuthModal.jsx`
**Purpose:** Combines `Modal.jsx` and `AuthForms.jsx` into a complete authentication popup.

### `src/components/layout/MainLayout.jsx`
**Purpose:** Updated sidebar that conditionally renders navigation and buttons based on auth state.  
**Implements:** Login/logout buttons, protected route links shown only to authenticated users.

### `src/services/videoService.js`
**Purpose:** Abstracts all video-related API calls.  
**Functions:** Fetch all videos, fetch following feed, like/unlike a video, post a comment.

### `src/services/userService.js`
**Purpose:** Abstracts all user-related API calls.  
**Functions:** Fetch user profile, follow/unfollow a user, search/list users.

### `src/components/ui/VideoCard.jsx`
**Purpose:** Displays a single video with real backend data and live interactions.  
**Implements:** Video playback controls, like/unlike toggle, comment interface, user info.

### `src/components/ui/VideoFeed.jsx`
**Purpose:** Fetches and renders a paginated list of videos from the backend.  
**Implements:** Loading states, error handling, For You and Following feed modes.

### `src/app/following/page.jsx`
**Purpose:** Shows a feed of videos exclusively from users the current user follows.  
**Handles:** Empty state when the user follows nobody.

### `src/app/explore-users/page.jsx`
**Purpose:** Discover other users on the platform with follow/unfollow buttons.

### `src/app/profile/[userId]/page.jsx`
**Purpose:** Dynamic profile page rendered per user based on the `userId` route parameter.  
**Displays:** Avatar, stats (followers, following, likes), and uploaded videos.

### `src/app/upload/page.jsx`
**Purpose:** Form for authenticated users to upload videos with captions and thumbnails.

---

## Features Implemented

- **API Client Setup:** Centralized Axios instance with base URL and automatic JWT token injection via request interceptors.
- **JWT Authentication:** Login and registration connected to the backend; tokens stored in `localStorage` and decoded client-side.
- **Auth Context:** Global React context provides `user`, `login`, and `logout` to all components without prop drilling.
- **Auth UI:** Reusable modal with login and signup forms, validation errors, and toast notifications on success or failure.
- **Protected Navigation:** Sidebar and header update based on login status — showing logout and profile links only when authenticated.
- **Real Video Feed:** `VideoFeed` replaced mock data with live API calls, includes loading spinners and error states.
- **Video Interactions:** Like/unlike toggling and comment posting wired to backend endpoints via `videoService`.
- **User Discovery:** Explore Users page lists all users with follow/unfollow buttons that update in real time.
- **Follow/Unfollow:** API calls in `userService` update follow state and reflect changes immediately in the UI.
- **Personalized Feed:** Following page fetches only videos from followed users; shows a friendly empty state otherwise.
- **Dynamic Profiles:** `[userId]` route renders any user's profile from a single page component.
- **Video Upload:** Authenticated users can upload videos with caption and thumbnail through a form connected to the backend.

---

## Authentication Flow

1. User clicks **Login** or **Sign Up** in the sidebar or header.
2. `AuthModal` opens with the relevant form (`AuthForms`).
3. On submit, `authContext` calls the backend auth endpoint via the Axios client.
4. On success, the JWT is stored in `localStorage` and the user state is set globally.
5. Subsequent API requests automatically include the token via the Axios request interceptor.
6. On **Logout**, the token is cleared from `localStorage` and the user state is reset.

---

## Testing the Application

| Test | Steps |
|---|---|
| **Register users** | Create 2–3 accounts to test social features |
| **Upload videos** | Log in with different accounts and upload videos with captions |
| **Follow users** | Use one account to follow others via Explore Users |
| **Following feed** | Verify the Following page only shows videos from followed accounts |
| **Like/unlike** | Toggle likes on videos and confirm the count updates |
| **View profiles** | Click a username to navigate to their dynamic profile page |
| **Auth flow** | Log out and log in with a different account; verify protected routes |

---

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Hook Form](https://react-hook-form.com/)
- [Axios Documentation](https://axios-http.com/docs/intro)
- [JWT Authentication](https://jwt.io/introduction)
- [Express.js Documentation](https://expressjs.com/)
- [Prisma ORM Documentation](https://www.prisma.io/docs)
- [Frontend Source Code](https://github.com/syangche/TikTok_Frontend.git)
- [Backend Source Code](https://github.com/syangche/TikTok_Server.git)
