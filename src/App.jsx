import { useState } from "react";
import TaskPopUp from "./components/TaskPopUp";

function App() {
   const [isOpen, setIsOpen] = useState(false);

   const handleOpen = () => {
      setIsOpen(!isOpen);
   };

   return (
      <>
         <div className="flex justify-center items-center h-screen relative">
            <button
               className="px-7 py-4 bg-yellow-400 rounded-lg cursor-pointer hover:scale-110 transition-transform duration-300 ease-in-out"
               onClick={handleOpen}
            >
               {isOpen ? "Close Task Management" : "Open Task Management"}
            </button>
            {isOpen && <TaskPopUp isOpen={isOpen} setIsOpen={setIsOpen} />}
         </div>
      </>
   );
}

export default App;
