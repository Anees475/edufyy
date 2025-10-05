# Educational Service (Minimal Starter)

## What is this
Ye ek minimal fullstack starter project hai:
- Frontend: React
- Backend: Node + Express (serves the frontend build + simple API `/api/hello`)
- `render.yaml` included for easy deploy to Render.com as a single Web Service

## Prerequisites (on your PC)
- Node.js (LTS) and npm
- Git
- GitHub account (you already have Render account)

## Quick local test (run these in terminal)
1. Unzip the project and open a terminal in the project folder.
2. Build frontend:
   ```
   cd frontend
   npm install
   npm run build
   ```
3. Start backend:
   ```
   cd ../backend
   npm install
   npm start
   ```
4. Open `http://localhost:3000` in your browser. You should see the site and it will call `/api/hello`.

## Push to GitHub (one-time)
1. Create a new empty repository on GitHub named `educational-service`.
2. From the project root:
   ```
   git init
   git add .
   git commit -m "initial commit - educational starter"
   git branch -M main
   git remote add origin https://github.com/<YOUR_USERNAME>/educational-service.git
   git push -u origin main
   ```

## Deploy to Render.com
1. In Render dashboard: New → Web Service.
2. Connect your GitHub account and select the `educational-service` repo and `main` branch.
3. Render will detect `render.yaml` and use it to build & start the service.
4. After deploy you will get a public URL (like `https://educational-service.onrender.com`).

## Next steps I can help with
- Add signup/login (JWT + MongoDB Atlas)
- Add course upload and dashboard pages
- Add admin/teacher roles
- Add SSL custom domain, environment variables, or CI tweaks

Agar tu chaahe to main abhi terminal commands step-by-step guide kar dunga (har command jab tu terminal me run karega to batao), ya main simple authentication + MongoDB wala next tutorial bana doon.
