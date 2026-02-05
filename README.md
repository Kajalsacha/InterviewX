
# InterviewX
InterviewX is a real-time coding interview platform that combines collaborative code editing, live video calls, secure code execution, and automated evaluation. It enables interviewers and candidates to solve problems together in an environment that closely mirrors real technical interviews.

<h1 align="center">✨ Full-Stack Interview Platform ✨</h1>



✨ Highlights:

- 🧑‍💻 VSCode-Powered Code Editor  
- 🔐 Authentication using JWT (Email & Password)  
- 🎥 1-on-1 Video Interview Rooms  
- 🧭 Dashboard with Live Stats  
- 🔊 Mic & Camera Toggle, Screen Sharing & Recording  
- 💬 Real-time Chat Messaging  
- ⚙️ Secure Code Execution in Isolated Environment  
- 🎯 Auto Feedback — Success / Fail based on test cases  
- 🎉 Confetti on Success + Notifications on Fail  
- 🧩 Practice Problems Page (solo coding mode)  
- 🔒 Room Locking — allows only 2 participants  
- 🧠 Background Jobs with Inngest (async tasks)  
- 🧰 REST API with Node.js & Express  
- ⚡ Data Fetching & Caching via TanStack Query  
- 🤖 CodeRabbit for PR Analysis & Code Optimization  
- 🧑‍💻 Git & GitHub Workflow (branches, PRs, merges)  
- 🚀 Deployment on Sevalla (free-tier friendly)

---



## 🧪 .env Setup

### Backend (`/backend`)

```bash
PORT=3000
NODE_ENV=development

DB_URL=your_mongodb_connection_url

JWT_SECRET=your_super_secret_key
JWT_EXPIRES_IN=7d

CLIENT_URL=http://localhost:5173

