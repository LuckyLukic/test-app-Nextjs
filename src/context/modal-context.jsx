import { createContext, useState } from "react";

export const ModalContext = createContext({
  toggleModal: () => {},
  isVisible: false,
});

export function ModalProvider({ children }) {
  const [modalIsVisible, setModalIsVisible] = useState(false);

  function modalHandler() {
    setModalIsVisible((prev) => !prev);
  }

  return (
    <ModalContext.Provider
      value={{ toggleModal: modalHandler, isVisible: modalIsVisible }}
    >
      {children}
    </ModalContext.Provider>
  );
}
