import { useContext, useRef } from "react";
import {PostList} from "../store/Post-list-Store";

const LoginForm = () => {
  const { addPost } =useContext(PostList);
  const PostTitleElement =useRef();
  const PostbodyElement =useRef();
  const reactionsElement =useRef();
  const tagsElement =useRef();
  const userIdElement =useRef();

  const handleSubmit = (event) => {
    event.preventDefault();
    const userId = userIdElement.current.value;
    const PostTitle = PostTitleElement.current.value;
    const PostBody = PostbodyElement.current.value;
    const reactions = reactionsElement.current.value;
    const tags = tagsElement.current.value.split(" ");
    userIdElement.current.value = "";
    PostTitleElement.current.value = "";
    PostbodyElement.current.value = "";
    reactionsElement.current.value = "";
    tagsElement.current.value = "";

    addPost(userId, PostTitle, PostBody, reactions, tags);
  };
  return (
    <form  onSubmit={handleSubmit}>
      <div class="mb-3">
        <label htmlFor="title" class="form-label">
          title
        </label>
        <input
          type="text"
          ref={PostTitleElement}
          class="form-control"
          id="title"
          placeholder="Enter title"
        />
      </div>
      <div class="mb-3">
        <label htmlFor="body" class="form-label">
          body
        </label>
        <textarea
          type="body"
          ref={PostbodyElement}
          class="form-control"
          id="body"
          placeholder="Enter body"
        />
        <div class="mb-3">
        <label htmlFor="reactions" class="form-label">
          reactions
        </label>
        <input
          type="text"
          ref={reactionsElement}
          class="form-control"
          id="reactions"
          placeholder="Enter reactions"
        />
      </div>
      <div class="mb-3">
        <label htmlFor="tage" class="form-label">
          tage
        </label>
        <input
          type="tage"
          ref={tagsElement}
          class="form-control"
          id="tage"
          placeholder="Enter tage"
        />
      </div>
      <div class="mb-3">
        <label htmlFor="userId" class="form-label">
          userId
        </label>
        <input
          type="userId"
          ref={userIdElement}
          class="form-control"
          id="userId"
          placeholder="Enter title"
        />
      </div>
      </div>
      <button type="submit" class="btn btn-primary">
        Post
      </button>
    </form>
  );
};
export default LoginForm;
