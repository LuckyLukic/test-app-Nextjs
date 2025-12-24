import classes from "./Post.module.css";

export default function Post({ author, body }) {
  // const name = ["Luke", "Ari"];
  // const index = Math.floor(Math.random() * 2);
  //const displayedName = name[index];

  return (
    <div className={classes.post}>
      {/* {<p>{displayedName}</p>}
      <p> React is awesome!</p> */}
      <p className={classes.author}>{author}</p>

      <p className={classes.text}>{body}</p>
    </div>
  );
}
