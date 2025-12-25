import React,{useState} from "react";
import HomePage from "./pages/HomePage.jsx";

export default function App(){
  const[page,setPage]=useState("home");
  return(
    <div className="app-container">
      <header>
        <div className="header-title">לב אחד / קהילה תומכת</div>
        <nav>
          <button className="btn btn-secondary" onClick={()=>setPage("home")}>בית</button>
        </nav>
      </header>
      <main className="main-content">
        {page==="home" && <HomePage />}
      </main>
      <footer>
        <small>מיזם קהילתי – גרסת דמו</small>
      </footer>
    </div>
  );
}
