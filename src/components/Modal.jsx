import classes from "./Modal.module.css";
import { useContext } from "react";
import { ModalContext } from "../context/modal-context";

export default function Modal({ children }) {
  const { toggleModal } = useContext(ModalContext);

  function stopPropagation(event) {
    event.stopPropagation();
  }

  return (
    <div className={classes.backdrop} onClick={toggleModal}>
      <dialog open className={classes.modal} onClick={stopPropagation}>
        {children}
      </dialog>
    </div>
  );
}
