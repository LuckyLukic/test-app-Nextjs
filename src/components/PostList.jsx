import Post from "./Post";
import classes from "./PostList.module.css";
import NewPost from "./NewPost";
import Modal from "./Modal";
import { useState } from "react";

export default function PostList() {
  const [textareaHandler, setTextAreaHandler] = useState({
    body: "",
    author: "",
  });

  const [modalIsVisible, setModalIsVisible] = useState(true);

  function inputHandler(event) {
    const { name, value } = event.target;

    setTextAreaHandler((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  }

  function hideModalHandler() {
    setModalIsVisible(false);
  }

  return (
    <>
      {modalIsVisible && (
        <Modal
          hideModalHandler={hideModalHandler}
          modalIsVisible={modalIsVisible}
        >
          <NewPost changeBodyHandler={inputHandler} />
        </Modal>
      )}

      <ul className={classes.posts}>
        <Post body={textareaHandler.body} author={textareaHandler.author} />

        <Post body="bello react 2" author="Ciccio 2" />

        <Post body="bello react 3" author="Ciccio 3" />
      </ul>
    </>
  );
}
