# 🎨 Matty – Online Graphic Design Tool  

Matty is a **Canva-style web app** built with **Next.js, Node.js microservices, and Fabric.js**.  
It allows users to create posters, banners, and social media graphics with **drag-and-drop editing, image uploads, text styling, and export options**.  

---

## 🚀 Features  
- 🔐 User Authentication (NextAuth – JWT/OAuth)  
- 🖼 Fabric.js Canvas Editor (shapes, text, images)  
- 💾 Save/Load Designs (MongoDB Atlas)  
- 📤 Export (PNG, JPG, SVG, JSON)  
- ☁️ Cloudinary for image uploads  
- 🗂 My Designs Dashboard  
- ↩️ Undo/Redo support  

---

## 🛠️ Tech Stack  
**Frontend**: Next.js, React, Zustand, TailwindCSS, Shadcn UI, Fabric.js  
**Backend**: Node.js, Express.js, Microservices, API Gateway  
**Database**: MongoDB Atlas + Mongoose  
**Auth**: NextAuth (JWT/OAuth)  
**Storage**: Cloudinary  
**Deployment**: Vercel (frontend), Render (backend)  

---

## ⚙️ Setup  
```bash
# Clone repo
git clone https://github.com/your-username/matty.git

# Install frontend
cd client && npm install

# Install backend
cd ../server && npm install

# Run backend (port 5000)
cd server && npm run dev

# Run frontend (port 3000)
cd client && npm run dev
