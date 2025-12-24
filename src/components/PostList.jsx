import Post from "./Post";
import classes from "./PostList.module.css";
import NewPost from "./NewPost";
import Modal from "./Modal";
import { useState } from "react";
import { useContext } from "react";
import { ModalContext } from "../context/modal-context";

export default function PostList() {
  const [posts, setPosts] = useState([{ body: "ciaone", author: "ciccio" }]);

  const { isVisible, toggleModal } = useContext(ModalContext);

  const [textareaHandler, setTextAreaHandler] = useState({
    body: "",
    author: "",
  });

  function submitPost(event) {
    event.preventDefault();

    const newPost = {
      body: textareaHandler.body,
      author: textareaHandler.author,
    };

    setPosts((prevPosts) => [...prevPosts, newPost]);

    setTextAreaHandler({ body: "", author: "" });

    toggleModal();
  }

  function inputHandler(event) {
    const { name, value } = event.target;

    setTextAreaHandler((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  }

  return (
    <>
      {isVisible && (
        <Modal>
          <NewPost changeBodyHandler={inputHandler} submitPost={submitPost} />
        </Modal>
      )}
      <ul className={classes.posts}>
        <Post body={textareaHandler.body} author={textareaHandler.author} />

        {posts.length > 0 &&
          posts.map((post, index) => {
            return <Post key={index} body={post.body} author={post.author} />;
          })}
        {/*  <Post body="bello react 2" author="Ciccio 2" />

        <Post body="bello react 3" author="Ciccio 3" /> */}
      </ul>
    </>
  );
}
