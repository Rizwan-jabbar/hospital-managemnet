import "./App.css";
import APPRoutes from "./appRoutes";
import { ensureSeedData } from "./services/dataStore";

ensureSeedData();

function App() {
  return (
    <div className="background-canvas">
      <APPRoutes />
    </div>
  );
}

export default App;