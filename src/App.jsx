import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home/Home";
import Course from "./pages/Course/Course";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/curso" element={<Course />} />
    </Routes>
  );
}

export default App;
