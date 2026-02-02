import { useState } from "react";
import TaskPopUp from "./components/TaskPopUp";

function App() {
   const [isOpen, setIsOpen] = useState(false);

   const handleOpen = (e) => {
      e.stopPropagation();
      setIsOpen(!isOpen);
   };

   const handleClose = (e) => {
      setIsOpen(false);
   };

   return (
      <>
         <div
            className="flex justify-center items-center h-screen relative"
            onClick={handleClose}
         >
            <button
               className="px-7 py-4 bg-yellow-400 rounded-lg cursor-pointer hover:scale-110 transition-transform duration-300 ease-in-out"
               onClick={handleOpen}
            >
               {isOpen ? "Close Task Management" : "Open Task Management"}
            </button>
            {isOpen && (
               <div onClick={(e) => e.stopPropagation()}>
                  <TaskPopUp isOpen={isOpen} setIsOpen={setIsOpen} />
               </div>
            )}
         </div>
      </>
   );
}

export default App;
