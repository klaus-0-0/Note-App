import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import Home from "./page/Home";
import CreateNotes from "./page/CreateNotes";
import Signup from "./page/Signup";
import Login from "./page/Login"
import ManageNotes from "./page/ManageNotes";

function App() {
  return (
    <ThemeProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/createnotes" element={<CreateNotes />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/Home" element={<Home />} />
          <Route path="/ManageNotes" element={<ManageNotes />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;