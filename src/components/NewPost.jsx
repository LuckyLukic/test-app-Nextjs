import classes from "./NewPost.module.css";
import { useContext } from "react";
import { ModalContext } from "../context/modal-context";

function NewPost({ changeBodyHandler, submitPost }) {
  const { toggleModal } = useContext(ModalContext);

  return (
    <form className={classes.form} onSubmit={submitPost}>
      <p>
        <label htmlFor="body">Text</label>
        <textarea
          id="body"
          required
          rows={3}
          name="body"
          onChange={changeBodyHandler}
        />
      </p>
      <p>
        <label htmlFor="name">Your name</label>
        <input
          type="text"
          id="name"
          required
          name="author"
          onChange={changeBodyHandler}
        />
      </p>

      <p className={classes.actions}>
        <button type="button" onClick={toggleModal}>
          Cancel
        </button>
        <button>Submit</button>
      </p>
    </form>
  );
}

export default NewPost;
