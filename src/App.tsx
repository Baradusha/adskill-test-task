import { StoreProvider } from "@app/providers/StoreProvider";
import { Dashboard } from "@pages/Dashboard";
import "./App.css";

function App() {
  return (
    <StoreProvider>
      <Dashboard />
    </StoreProvider>
  );
}

export default App;
