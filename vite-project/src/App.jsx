import AppRouter from "./routes/AppRouter"
import { ToastContainer } from "react-toastify"


function App() {
  return (
   <>
    <ToastContainer position="top-left" autoClose={1000} />
    <AppRouter/>
   </>
  )
}

export default App
