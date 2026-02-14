# Smart Caption Generator - Backend API

Backend server for the Smart Caption Generator application built with Express.js, Node.js, and MongoDB.

## 🚀 Features

- **RESTful API** for caption generation
- **MongoDB Integration** for data persistence
- **User Authentication** with JWT tokens
- **File Upload** support for images
- **Caption History** tracking
- **Statistics Dashboard** data

## 📋 Prerequisites

Before running the backend, make sure you have:

- **Node.js** (v14 or higher)
- **MongoDB** installed locally OR a MongoDB Atlas account
- **npm** or **yarn** package manager

## 🛠️ Installation

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
   - Copy `.env` file and update the MongoDB URI if needed
   - For **local MongoDB**: Keep the default `mongodb://localhost:27017/caption_generator`
   - For **MongoDB Atlas**: Replace with your connection string

## 🔧 MongoDB Setup

### Option 1: Local MongoDB

1. Install MongoDB from [https://www.mongodb.com/try/download/community](https://www.mongodb.com/try/download/community)

2. Start MongoDB service:
   - **Windows**: MongoDB usually starts automatically as a service
   - **Mac**: `brew services start mongodb-community`
   - **Linux**: `sudo systemctl start mongod`

3. Verify MongoDB is running:
```bash
mongosh
```

### Option 2: MongoDB Atlas (Cloud)

1. Create a free account at [https://www.mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)

2. Create a new cluster

3. Get your connection string and update `.env`:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/caption_generator?retryWrites=true&w=majority
```

## ▶️ Running the Server

### Development Mode (with auto-reload):
```bash
npm run dev
```

### Production Mode:
```bash
npm start
```

The server will start on `http://localhost:3001`

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (requires token)

### Caption Generation
- `POST /api/caption/generate` - Generate captions, hashtags, and emojis
- `POST /generate` - Legacy endpoint (backward compatible)

### History
- `GET /api/history` - Get caption history (with pagination)
- `GET /api/history/:id` - Get single history entry
- `DELETE /api/history/:id` - Delete history entry
- `GET /api/history/stats/summary` - Get usage statistics

### Health Check
- `GET /health` - Server health status

## 📁 Project Structure

```
backend/
├── models/
│   ├── User.js              # User model with authentication
│   └── CaptionHistory.js    # Caption history model
├── routes/
│   ├── auth.js              # Authentication routes
│   ├── caption.js           # Caption generation routes
│   └── history.js           # History management routes
├── uploads/                 # Uploaded images directory
├── .env                     # Environment variables
├── .gitignore              # Git ignore file
├── package.json            # Dependencies and scripts
├── server.js               # Main server file
└── README.md               # This file
```

## 🔑 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | `3001` |
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/caption_generator` |
| `JWT_SECRET` | Secret key for JWT tokens | Change in production! |
| `NODE_ENV` | Environment mode | `development` |

## 📝 Example API Usage

### Generate Caption
```javascript
const formData = new FormData();
formData.append('keywords', 'travel, beach, sunset');
formData.append('mood', 'romantic');
formData.append('plateform', 'instagram');
formData.append('image', imageFile); // optional

const response = await fetch('http://localhost:3001/generate', {
  method: 'POST',
  body: formData
});

const data = await response.json();
console.log(data.captions, data.hastags, data.emojis);
```

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running
- Check the connection string in `.env`
- For Atlas, ensure your IP is whitelisted

### Port Already in Use
- Change the `PORT` in `.env` file
- Or kill the process using port 3001

### Module Not Found
- Run `npm install` to install all dependencies

## 📦 Dependencies

- **express** - Web framework
- **mongoose** - MongoDB ODM
- **cors** - Cross-origin resource sharing
- **multer** - File upload handling
- **jsonwebtoken** - JWT authentication
- **bcryptjs** - Password hashing
- **dotenv** - Environment variable management

## 🔒 Security Notes

⚠️ **Important for Production:**
- Change `JWT_SECRET` in `.env` to a strong random string
- Use HTTPS for all communication
- Implement rate limiting
- Add input validation and sanitization
- Use environment-specific configurations

## 📄 License

ISC
