import { Navigate, Outlet } from "react-router-dom";
import UserInitializer from "./components/UserInitializer";

function App() {
  return (
    <UserInitializer>
      <Outlet />
    </UserInitializer>
  );
}

export default App;
