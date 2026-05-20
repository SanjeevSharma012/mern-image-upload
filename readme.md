# MERN Social Feed App

A full stack social media feed application built using the MERN stack. Users can upload images with captions and view posts dynamically in the feed.

---

## Features

- Create posts with image upload
- Dynamic feed rendering
- React frontend
- Express & Node.js backend
- MongoDB database
- Multer image handling
- ImageKit cloud storage integration
- REST API implementation

---

## Tech Stack

### Frontend
- React.js
- Axios
- React Router DOM

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- Multer
- CORS

---

## Installation

### Clone Repository

```bash
git clone https://github.com/your-username/mern-social-feed.git
```

---

## Backend Setup

```bash
cd backend
npm install
```

Create `.env` file:

```env
PORT=3000
MONGODB_URI=your_mongodb_uri
IMAGEKIT_PUBLIC_KEY=your_public_key
IMAGEKIT_PRIVATE_KEY=your_private_key
IMAGEKIT_URL_ENDPOINT=your_url_endpoint
```

Start backend server:

```bash
npm start
```

---

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

---

## API Routes

### Create Post

```http
POST /posts
```

### Get All Posts

```http
GET /posts
```

---

## Folder Structure

```bash
project-root
│
├── backend
│   ├── models
│   ├── services
│   ├── app.js
│   └── server.js
│
├── frontend
│   ├── src
│   │   ├── pages
│   │   ├── App.jsx
│   │   └── main.jsx
│
└── README.md
```

---

## Author

Sanjeev Sharma

---

## License

This project is open source and available under the MIT License.