import React from "react";
import {BrowserRouter as Router, Routes, Route} from "react-router-dom";
import CreatePost from "./pages/createPost.jsx";
import Feed from "./pages/Feed.jsx";



function App() {
  return (
   <Router>
    <Routes>
      <Route path='/create-post' element={<CreatePost />} />
      <Route path='/Feed' element={<Feed/>} />
    </Routes>
   </Router>
  );
}

export default App;