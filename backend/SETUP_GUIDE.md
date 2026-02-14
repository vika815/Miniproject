# Backend Setup Guide

## 🚨 PowerShell Script Execution Issue

If you're seeing an error about "running scripts is disabled", you have a few options:

### Option 1: Run npm in Command Prompt (Recommended)
1. Open **Command Prompt** (cmd.exe) as Administrator
2. Navigate to the backend folder:
   ```cmd
   cd "c:\Users\Lenovo\OneDrive\Desktop\Mini project\backend"
   ```
3. Install dependencies:
   ```cmd
   npm install
   ```

### Option 2: Temporarily Enable Scripts in PowerShell
1. Open **PowerShell** as Administrator
2. Run this command:
   ```powershell
   Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
   ```
3. Type 'Y' to confirm
4. Then navigate to backend and run:
   ```powershell
   cd "c:\Users\Lenovo\OneDrive\Desktop\Mini project\backend"
   npm install
   ```

### Option 3: Use the full npm path
```powershell
& "C:\Program Files\nodejs\npm.cmd" install
```

## 📦 After Installing Dependencies

Once npm install completes successfully, you need to:

### 1. Install and Start MongoDB

**For Windows:**
1. Download MongoDB Community Server: https://www.mongodb.com/try/download/community
2. Install with default settings
3. MongoDB will start automatically as a Windows service

**Verify MongoDB is running:**
```cmd
mongosh
```

If you see a MongoDB shell prompt, it's working! Type `exit` to quit.

### 2. Start the Backend Server

**In Command Prompt:**
```cmd
cd "c:\Users\Lenovo\OneDrive\Desktop\Mini project\backend"
npm run dev
```

**Or without nodemon:**
```cmd
npm start
```

You should see:
```
🚀 Server is running on http://localhost:3001
✅ MongoDB connected successfully
```

### 3. Test the API

Open your browser and visit: `http://localhost:3001/health`

You should see:
```json
{
  "status": "OK",
  "message": "Backend server is running",
  "timestamp": "..."
}
```

## 🔧 Quick Installation Commands (for Command Prompt)

```cmd
cd "c:\Users\Lenovo\OneDrive\Desktop\Mini project\backend"
npm install
npm start
```

## 🌐 Using MongoDB Atlas (Cloud) Instead

If you don't want to install MongoDB locally:

1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a free cluster
4. Get your connection string
5. Update `.env` file:
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/caption_generator
   ```

## ✅ Verification Checklist

- [ ] Node.js is installed (`node --version`)
- [ ] npm is working (`npm --version`)
- [ ] Backend dependencies installed (`npm install` completed)
- [ ] MongoDB is running (local or Atlas)
- [ ] `.env` file has correct MongoDB URI
- [ ] Backend server starts without errors (`npm start`)
- [ ] Health endpoint responds (`http://localhost:3001/health`)
- [ ] Frontend can connect to backend

## 🐛 Common Issues

### "Cannot find module 'mongoose'"
- Run `npm install` again

### "MongoDB connection error"
- Check if MongoDB is running
- Verify MONGODB_URI in `.env`

### "Port 3001 already in use"
- Change PORT in `.env` to another number (e.g., 3002)
- Update frontend Generator.js to use the new port

## 📞 Need Help?

Check the main README.md for detailed API documentation and examples!
