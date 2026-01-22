# Media Gallery App

A modern React application for managing users, albums, and photos. Built with **React 19**, **Redux Toolkit** with **RTK Query**, **Vite**, and **Tailwind CSS**, this project demonstrates advanced state management, API integration, and asynchronous data handling.

## Overview

This application allows users to:

- **View users** fetched from a backend API
- **Create new users** dynamically
- **Manage albums** for each user (add, delete, delete all)
- **View photos** in each album
- **Loading states** with skeleton loaders and shimmer animations
- **Expandable panels** for better UI organization

## Features

- ✅ **User Management**: Fetch, create, and manage users
- ✅ **Album Management**: Add, delete, and delete all albums per user
- ✅ **Photo Gallery**: View photos organized by albums
- ✅ **RTK Query**: Efficient API data fetching and caching
- ✅ **Loading States**: Skeleton loaders with shimmer animations
- ✅ **Expandable Panels**: Accordion-style UI for albums and photos
- ✅ **Error Handling**: Graceful error messages and retry logic
- ✅ **Responsive Design**: Mobile-friendly with Tailwind CSS
- ✅ **Mock API**: JSON Server for local development

## Getting Started

### Prerequisites

- Node.js (v16+)
- npm or yarn

### Installation

```bash
cd media
npm install
```

### Development

Start both the React dev server and JSON Server:

```bash
# Terminal 1: React dev server
npm run dev
```

```bash
# Terminal 2: JSON Server (in the same directory)
npm run server
```

Opens the app at `http://localhost:5173` with the API running on `http://localhost:3005`.

### Build

```bash
npm run build
```

Creates an optimized production build in the `dist/` directory.

### Lint

```bash
npm run lint
```

## Project Structure

```
src/
├── components/
│   ├── UsersList.jsx          # Display and manage users
│   ├── UsersListItem.jsx      # Individual user item with albums/photos
│   ├── AlbumsList.jsx         # Display albums for a user
│   ├── AlbumsListItem.jsx     # Individual album with photos
│   ├── PhotosList.jsx         # Display photos in an album
│   ├── PhotosListItem.jsx     # Individual photo item
│   ├── ExpandablePanel.jsx    # Collapsible panel component
│   ├── Panel.jsx              # Panel wrapper
│   ├── Button.jsx             # Reusable button
│   └── Skeleton.jsx           # Loading skeleton with shimmer
├── hooks/
│   └── useThunk.js            # Custom hook for async thunk handling
├── store/
│   ├── index.js               # Redux store configuration
│   ├── thunks/
│   │   └── fetchUsers.js      # Thunk for fetching users
│   ├── slices/
│   │   └── usersSlice.js      # Redux slice for users
│   └── apis/
│       ├── albumsApi.js       # RTK Query for albums
│       └── photosApi.js       # RTK Query for photos
├── App.jsx
├── main.jsx
└── index.css                  # Tailwind + custom shimmer animation
```

## API Structure (JSON Server)

### Users

- `GET /users` - Fetch all users
- `POST /users` - Create a new user

### Albums

- `GET /albums?userId={id}` - Fetch albums for a user
- `POST /albums` - Create an album
- `DELETE /albums/{id}` - Delete a specific album
- `DELETE /albums?userId={id}` - Delete all albums for a user (custom implementation)

### Photos

- `GET /photos?albumId={id}` - Fetch photos for an album

## Key Technologies

- **React 19**: Modern UI library with latest hooks
- **Redux Toolkit**: Simplified Redux state management
- **RTK Query**: Built-in data fetching and caching
- **Vite**: Fast build tool and dev server
- **Tailwind CSS**: Utility-first styling
- **JSON Server**: Mock REST API for development
- **Faker.js**: Generate realistic mock data

## Core Concepts

### RTK Query (Albums & Photos)

Uses `createApi` with `fetchBaseQuery` for:

- Automatic caching
- Cache invalidation on mutations
- Tag-based cache management
- Automatic re-fetching on data changes

### Custom useThunk Hook

Manages async Redux thunk operations with:

- Loading states
- Error handling
- Simplified error and data access

### Skeleton Loaders

Placeholder components with shimmer animation while data loads.

### ExpandablePanel

Collapsible UI component for organizing content.

## Data Flow

1. **User loads the app** → Fetches users from API
2. **Click a user** → Expands panel showing user's albums
3. **Add album** → Mutation creates album and invalidates cache
4. **Delete album** → Mutation deletes and refetches data
5. **View album** → Fetches and displays photos

## Components

### UsersList

Displays all users with add button. Shows loading skeleton while fetching.

### UsersListItem

Expandable panel showing user details and their albums/photos management.

### AlbumsList

Lists all albums for a selected user with actions.

### AlbumsListItem

Individual album with delete and delete-all options.

### PhotosList

Displays photos for an album.

### ExpandablePanel

Reusable accordion component for expandable content.

### Skeleton

Loading placeholder with shimmer animation.

## Styling

- **Tailwind CSS**: Utility classes for responsive design
- **Custom CSS**: Shimmer animation for skeleton loaders
- **Responsive**: Mobile-first design approach

## API Response Example

**Users:**

```json
[
  { "id": "f276", "name": "Jeffrey Greenfelder V" },
  { "id": "3419", "name": "Sabrina Simonis" }
]
```

**Albums:**

```json
[
  { "id": "abc1", "userId": "f276", "title": "Vacation Photos" },
  { "id": "abc2", "userId": "f276", "title": "Family Memories" }
]
```

## Error Handling

- Network errors display error messages
- Retry logic via RTK Query cache invalidation
- Graceful fallbacks for missing data

## Performance Optimizations

- RTK Query caching prevents unnecessary API calls
- Skeleton loaders improve perceived performance
- Tag-based invalidation for precise cache management
- Memoization in components via React 19

## Notes

- JSON Server runs on `http://localhost:3005`
- React app runs on `http://localhost:5173`
- Both must be running for the app to work
- User and album data is generated with Faker.js on creation

## Future Enhancements

- Edit user/album titles
- Upload and display actual photos
- Search and filter functionality
- Pagination for large datasets
- User authentication
- Persist data to real backend
- Dark mode support
