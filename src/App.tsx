import { Outlet } from "react-router-dom"
import Navigation from "./Pages/templates/navigation"
import "./assets/css/Main.css"
export default function App(){
  
  return (
    <>
      <header>
        <nav>
          <Navigation />
        </nav>
      </header>
      <main>
        <Outlet/>
      </main>
    </>
  )
}