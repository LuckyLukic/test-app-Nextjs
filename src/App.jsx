import PostList from "./components/PostList";
import MainHeader from "./components/MainHeader";
import { ModalProvider } from "./context/modal-context";

function App() {
  return (
    <ModalProvider>
      <MainHeader></MainHeader>
      <main>
        <PostList></PostList>
      </main>
    </ModalProvider>
  );
}

export default App;
