# Smart Caption Generator - Architecture Overview

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         FRONTEND (React)                         │
│                     Port: 3000 (Development)                     │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌──────────────┐         ┌──────────────────────────┐          │
│  │  Login.js    │────────▶│  Generator.js            │          │
│  │              │         │  - Upload Image          │          │
│  │  - Username  │         │  - Enter Keywords        │          │
│  │  - Password  │         │  - Select Mood           │          │
│  └──────────────┘         │  - Select Platform       │          │
│                           │  - Generate Captions     │          │
│                           └──────────┬───────────────┘          │
│                                      │                           │
└──────────────────────────────────────┼───────────────────────────┘
                                       │
                               HTTP POST Request
                          (multipart/form-data for images)
                                       │
                                       ▼
┌─────────────────────────────────────────────────────────────────┐
│                      BACKEND (Express + Node.js)                 │
│                           Port: 3001                             │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌────────────────┐       ┌────────────────────────────┐        │
│  │  server.js     │◀─────▶│  Routes                     │        │
│  │                │       │  ├─ auth.js                 │        │
│  │  - CORS        │       │  ├─ caption.js              │        │
│  │  - Multer      │       │  └─ history.js              │        │
│  │  - Mongoose    │       └────────────┬────────────────┘        │
│  └────────────────┘                    │                         │
│                                        │                         │
│                           ┌────────────┴────────────┐            │
│                           │                         │            │
│                   ┌───────▼────────┐       ┌───────▼────────┐   │
│                   │   Models       │       │   Helpers      │   │
│                   │                │       │                │   │
│                   │ - User.js      │       │ - Generate     │   │
│                   │ - Caption      │       │   Captions     │   │
│                   │   History.js   │       │ - Generate     │   │
│                   │                │       │   Hashtags     │   │
│                   └────────┬───────┘       │ - Generate     │   │
│                            │               │   Emojis       │   │
│                            │               └────────────────┘   │
│                            │                                     │
└────────────────────────────┼─────────────────────────────────────┘
                             │
                        Mongoose ODM
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                        MongoDB DATABASE                          │
│                   Port: 27017 (Local)                           │
│                   OR Cloud (MongoDB Atlas)                      │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  Collections:                                                    │
│                                                                   │
│  ┌──────────────────┐          ┌──────────────────────────┐     │
│  │  users           │          │  captionhistories        │     │
│  ├──────────────────┤          ├──────────────────────────┤     │
│  │ - _id            │          │ - _id                    │     │
│  │ - username       │          │ - userId (ref)           │     │
│  │ - email          │          │ - keywords               │     │
│  │ - password       │          │ - mood                   │     │
│  │ - fullName       │          │ - platform               │     │
│  │ - profilePicture │          │ - image                  │     │
│  │ - createdAt      │          │ - captions []            │     │
│  │ - lastLogin      │          │ - hashtags []            │     │
│  └──────────────────┘          │ - emojis []              │     │
│                                │ - createdAt              │     │
│                                └──────────────────────────┘     │
│                                                                   │
└─────────────────────────────────────────────────────────────────┘
```

## 📊 Data Flow

### Caption Generation Flow:

1. **User Input** (Frontend)
   - User fills form: keywords, mood, platform, image (optional)
   - Clicks "Generate Caption" button

2. **API Request**
   - Frontend sends POST to `/generate` endpoint
   - FormData includes: keywords, mood, platform, image file

3. **Backend Processing**
   - Multer middleware saves uploaded image to `uploads/` folder
   - Server extracts form data
   - Calls helper functions:
     - `generateCaptions()` - Creates 3-5 captions
     - `generateHashtags()` - Creates keyword + platform hashtags
     - `generateEmojis()` - Selects mood-appropriate emojis

4. **Database Storage**
   - Creates new CaptionHistory document
   - Saves all generated content to MongoDB

5. **Response**
   - Returns JSON with captions, hashtags, emojis, historyId
   - Frontend displays results in card components

## 🔐 Authentication Flow (Future Enhancement)

```
┌──────────┐          ┌──────────┐          ┌──────────┐
│  Login   │─register→│  Backend │─hash pwd→│ MongoDB  │
│  Page    │          │  /auth   │          │  users   │
└──────────┘          └──────────┘          └──────────┘
     │                     │
     └─────login───────────┘
                    ↓
              Generate JWT Token
                    ↓
         Store in localStorage
                    ↓
      Send in Authorization header
           for protected routes
```

## 📁 File Structure

```
Mini project/
│
├── frontend/                    # React Application
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Login.js        # Login page
│   │   │   ├── Generator.js    # Main caption generator
│   │   │   └── Generator.css   # Styles
│   │   ├── App.js              # Router configuration
│   │   └── index.js            # Entry point
│   └── package.json
│
└── backend/                     # Express API Server
    ├── models/
    │   ├── User.js             # User schema
    │   └── CaptionHistory.js   # History schema
    ├── routes/
    │   ├── auth.js             # Authentication endpoints
    │   ├── caption.js          # Caption generation
    │   └── history.js          # History management
    ├── uploads/                # Uploaded images
    ├── .env                    # Environment config
    ├── .gitignore
    ├── server.js               # Main server
    ├── package.json
    └── README.md
```

## 🔌 API Endpoints Summary

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/generate` | Generate caption (legacy, compatible) |
| POST | `/api/caption/generate` | Generate caption (new) |
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/auth/profile` | Get user profile |
| GET | `/api/history` | Get caption history |
| GET | `/api/history/:id` | Get single history |
| DELETE | `/api/history/:id` | Delete history |
| GET | `/api/history/stats/summary` | Get statistics |
| GET | `/health` | Health check |

## 🎨 Frontend Components Analysis

### Login.js
- **Purpose**: User authentication (currently hardcoded)
- **State**: username, password, user
- **Navigation**: Redirects to `/Generator` on success
- **Features**: Google login placeholder

### Generator.js
- **Purpose**: Main caption generation interface
- **State**: keywords, mood, platform, image, caption, hashtags, emojis, loading
- **API Call**: Axios POST to `http://localhost:3001/generate`
- **Features**: 
  - File upload
  - Form inputs (keywords, mood, platform)
  - Results display with copy buttons
  - Loading states

## 🛠️ Technology Stack

### Frontend
- **React** 19.2.4
- **React Router DOM** 7.13.0
- **React Bootstrap** 2.7.4
- **Axios** 1.13.5
- **Bootstrap** 5.3.3

### Backend
- **Express** 4.18.2
- **Mongoose** 8.0.0
- **Multer** 1.4.5 (file uploads)
- **bcryptjs** 2.4.3 (password hashing)
- **jsonwebtoken** 9.0.2 (JWT auth)
- **CORS** 2.8.6
- **dotenv** 17.3.1

### Database
- **MongoDB** (local or Atlas cloud)

## 🚀 Deployment Considerations

### Frontend
- Build: `npm run build`
- Deploy to: Netlify, Vercel, or GitHub Pages
- Update API URL to production backend

### Backend
- Deploy to: Heroku, Railway, Render, or AWS
- Set environment variables in hosting platform
- Use MongoDB Atlas for cloud database

### Environment Variables (Production)
- Change `JWT_SECRET` to strong random string
- Update `MONGODB_URI` to production database
- Set `NODE_ENV=production`
- Configure CORS to allow only frontend domain

## 📈 Future Enhancements

1. **AI Integration**: Use OpenAI or Google Gemini API for smarter captions
2. **Image Analysis**: Analyze uploaded images to generate relevant captions
3. **User Accounts**: Full authentication with saved preferences
4. **Favorites**: Save favorite generated captions
5. **Analytics**: Track most popular moods and platforms
6. **Batch Generation**: Generate multiple variations at once
7. **Templates**: Pre-made caption templates
8. **Social Sharing**: Direct share to social platforms
