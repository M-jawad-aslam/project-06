import { useContext, useEffect, useState} from "react";
import Post from "./Post";
import {PostList as  PostListDate } from "../Store/Post-list-Store.jsx";
import Wellcome  from "./Wellcom";
import Loading from "./Loading";




let Postlist = () => {
  const { postList ,addInitialPosts} = useContext(PostListDate);
  const {fetching,setfetching} =useState(false);

  useEffect(()=>{
    setfetching(true);
    const controller = new AbortController();
    const signal = controller.signal;


    fetch("https://dummyjson.com/posts", {signal} )
    .then((res) => res.json())
    .then(date =>{
    addInitialPosts(date.Posts);
    setfetching(false);
    });

    return ()=>{
      console.log("unmount");
      controller.abort();
    }
  },[]);



  return (
    <>
    {!fetching && <Loading/>}
    {postList.length ===0 && <Wellcome/>}
      {postList.map((post) => (
        <Post key={post.id} post={post} />
      ))}
    </>
  );


};


export default Postlist;







// import { useContext, useState } from "react";
// import Post from "./Post";
// import { PostList as PostListDate } from "../Store/Post-list-Store.jsx";
// import Wellcome from "./Wellcom";

// let Postlist = () => {
//   const { postList ,addInitialPosts} = useContext(PostListDate);
//   const [dataFetched, setdataFetched] = useState(false);


//   if(!dataFetched){
//     fetch("https://dummyjson.com/posts")
//     .then((res) => res.json())
//     .then(date =>{
//     addInitialPosts(date.Posts);
//     });
//     setdataFetched(true);
//   }


//   return (
//     <>
//       {postList.length === 0 && <Wellcome/>
//       }
//       {postList.map((post) => (
//         <Post key={post.id} post={post} />
//       ))}
//     </>
//   );
// };

// export default Postlist;
