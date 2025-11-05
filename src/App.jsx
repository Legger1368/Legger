import "./App.css";
import HomePage from "./pages/HomePage";
import { Routes, Route } from "react-router-dom";
import Favorite from "./pages/Favorite";
import NavBar from "./compopnents/NavBar";

function App() {
  return (
    <div>
      <NavBar />

      <div className="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/favorites" element={<Favorite />} />
        </Routes>
        {/* <Text display = "Hello" /> */}
      </div>
    </div>
  );
}

// const Text = ({display})=>{
//   return (<div>

//     <p>{display}</p>
//   </div>)

// }

export default App;
