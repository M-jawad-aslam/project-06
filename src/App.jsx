import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Sidebar from "./components/Sidebar";
import CreatePost from "./components/CreatePost.jsx";
import Post from "./components/Post";
import Postlist from "./components/Postlist.jsx";
import { useState } from "react";
import PostListProvider from "./store/Post-list-Store.jsx";


function App() {

  let [selectedTab, setSelectedTab] = useState("Create Post");

  return (
    <PostListProvider>
      <div className="app-container">
            <Sidebar selectedTab={selectedTab} setSelectedTab={setSelectedTab}></Sidebar>
        <div className="container">
            <Header></Header>
            {selectedTab=== "Home"?<Postlist /> : <CreatePost />}
            <Footer></Footer>
        </div>
      </div>
    </PostListProvider>
  )
};
export default App
