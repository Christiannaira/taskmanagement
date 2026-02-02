import React from "react";

const TaskPopUp = () => {
   const handleSubmit = (e) => {
      e.preventDefault();
      alert("Task Added");
   };

   return (
      <div className="w-5/12 bg-gray-50 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-7 rounded-lg shadow-lg">
         <h2 className="text-4xl text-gray-800 font-semibold">To-Do List</h2>
         <div className="mt-6 mb-6">
            <form className="flex relative" onSubmit={handleSubmit}>
               <input
                  type="text"
                  placeholder="add your task here"
                  className="p-5 rounded-full flex-grow bg-gray-100"
               />
               <button
                  type="submit"
                  className="absolute right-0 top-1/2 bottom-1/2 -translate-y-1/2 bg-yellow-400 h-full max-w-full w-50 rounded-full"
               >
                  Add
               </button>
            </form>
         </div>
         <div>list</div>
      </div>
   );
};

export default TaskPopUp;
