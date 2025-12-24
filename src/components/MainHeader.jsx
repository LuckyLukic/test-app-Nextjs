import { MdPostAdd, MdMessage } from "react-icons/md";
import { useContext } from "react";
import { ModalContext } from "../context/modal-context";

import classes from "./MainHeader.module.css";

function MainHeader() {
  const { toggleModal } = useContext(ModalContext);

  return (
    <header className={classes.header}>
      <h1 className={classes.logo}>
        <MdMessage />
        React Poster
      </h1>
      <p>
        <button className={classes.button} onClick={toggleModal}>
          <MdPostAdd size={18} />
          New Post
        </button>
      </p>
    </header>
  );
}

export default MainHeader;
