// import { useContext } from "react";
// import { AiFillDelete } from "react-icons/ai";
// import { PostList } from "../store/Post-list-Store";

// let Post =({post}) =>{


//   const {deletePost} =useContext(PostList);
//   return(
//       <div class="card" style={{ width: "18rem" }}>
//       <div class="card-body">
//         <h5 class="card-title">{post.title}
//           <span class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" onClick={()=>deletePost(post.id)}>
//           <AiFillDelete />
//   </span>
//         </h5>
//         <p class="card-text">{post.body}
//         </p>
//         {post.tag.map((tag)=>(
//            <span className="badge text-bg-primary jawad"> {tag}</span>
//         ))};
//         <div class="alert alert-secondary" role="alert">
//           Reactions : {post.reactions}
// </div>
//       </div>
//     </div>
//   )
// }
// export default Post;










import { useContext } from "react";
import { AiFillDelete } from "react-icons/ai";
import { PostList } from "../store/Post-list-Store";

let Post = ({ post }) => {
  const { deletePost } = useContext(PostList);

  return (
    <div className="card" style={{ width: "18rem" }}>
      <div className="card-body position-relative">
        <h5 className="card-title">
          {post.title}
          <span
            className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
            onClick={() => deletePost(post.id)}
            style={{ cursor: "pointer" }}
          >
            <AiFillDelete />
          </span>
        </h5>

        <p className="card-text">{post.body}</p>

        {post.tags?.map((tag, index) => (
          <span key={index} className="badge text-bg-primary m-1">
            {tag}
          </span>
        ))}

        <div className="alert alert-secondary mt-2" role="alert">
          Reactions: {post.reactions}
        </div>
      </div>
    </div>
  );
};

export default Post;
