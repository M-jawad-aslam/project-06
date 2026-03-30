
import { createContext, useReducer } from "react";

export const PostList = createContext({
  postList: [],
  addPost: () => {},
  addInitialPosts: () => {},
  deletePost: () => {},
});
// Reducer function
const postListReducer = (currPostList, action) => {
  let newPostList=currPostList
  if (action.type === "POST_DELETE"){
    newPostList= currPostList.filter((post)=>post.id !== action.payload.postId);
  }
  else if (action.type === "ADD_INITIAL_POSTS"){
    newPostList = action.payload.posts;
  }
  else if ( action.type === "POST_ADD"){
    newPostList= [action.payload, ...currPostList]
  }
  return newPostList;
};
const PostListProvider = ({ children }) => {
  const [postList, dispatchPostList] = useReducer(postListReducer, []);
  const addPost = (userId, PostTitle, PostBody, reactions, tags) => {
    dispatchPostList({
      type: "POST_ADD",
      payload: {
      id :Date.now(),
      title : PostTitle,
      body : PostBody,
      reactions : reactions,
      userId : userId,
      tages :tags,
},});
  };

const addInitialPosts = (posts) => {
    dispatchPostList({
      type: "ADD_INITIAL_POSTS",
      payload: {
      posts,
},});
  };
  const deletePost = (postId) => {
    dispatchPostList({
      type: "POST_DELETE",
      payload:{
      postId
      },
    })
  };

  return (
    <PostList.Provider value={{ postList, addPost,addInitialPosts,deletePost }}>
      {children}
    </PostList.Provider>
  );
};
export default PostListProvider;