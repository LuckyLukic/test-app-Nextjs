import classes from "./NewPost.module.css";

function NewPost({ changeBodyHandler }) {
  return (
    <form className={classes.form}>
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
    </form>
  );
}

export default NewPost;
