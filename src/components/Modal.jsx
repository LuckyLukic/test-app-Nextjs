import classes from "./Modal.module.css";

export default function ({ children, hideModalHandler }) {
  return (
    <>
      <div className={classes.backdrop} onClick={hideModalHandler}>
        <dialog open className={classes.modal}>
          {children}
        </dialog>
      </div>
    </>
  );
}
