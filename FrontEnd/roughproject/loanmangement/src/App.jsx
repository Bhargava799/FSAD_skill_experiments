import { BrowserRouter } from "react-router-dom";
import Navbar from "./components/Navbar";
import Routing from "./components/Routing";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routing />
    </BrowserRouter>
  );
}

export default App;