import React, { useEffect, useState } from "react";
import { IoCloseOutline } from "react-icons/io5";

const TaskPopUp = () => {
   const [task, setTask] = useState("");
   const [taskList, setTaskList] = useState([]);
   const [count, setCount] = useState(0);

   const handleSubmit = (e) => {
      e.preventDefault();

      if (task.trim() === "") {
         alert("Please enter a task.");
         return;
      }

      const newTask = {
         id: count + 1,
         title: task,
         completed: false,
      };

      setTaskList((prevList) => {
         return [...prevList, newTask];
      });
      setCount(count + 1);
      setTask("");
   };

   const handleItem = (id) => {
      setTaskList((prevList) =>
         prevList.map((item) =>
            item.id === id ? { ...item, completed: !item.completed } : item,
         ),
      );
   };

   useEffect(() => {
      console.log(taskList);
   }, [taskList]);

   return (
      <div className="w-5/12 bg-gray-50 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-7 rounded-lg shadow-xl">
         <h2 className="text-4xl text-gray-800 font-semibold">To-Do List</h2>
         <div className="mt-6 mb-6">
            <form className="flex relative" onSubmit={handleSubmit}>
               <input
                  type="text"
                  placeholder="add your task here"
                  className="p-5 rounded-full flex-grow bg-gray-100 focus:outline-gray-200"
                  value={task}
                  onChange={(e) => setTask(e.target.value)}
               />
               <button
                  type="submit"
                  className="absolute right-0 top-1/2 bottom-1/2 -translate-y-1/2 bg-yellow-400 h-full max-w-full w-50 rounded-full cursor-pointer"
               >
                  Add
               </button>
            </form>
         </div>
         <div>
            {taskList.map((taskItem, index) => (
               <div
                  key={taskItem.id}
                  className="flex mt-3 mb-3 p-2 justify-between items-center"
               >
                  <div className="flex items-center gap-5">
                     <input
                        type="checkbox"
                        checked={taskItem.completed}
                        onChange={() => handleItem(taskItem.id)}
                     />
                     <h2>{taskItem.title}</h2>
                  </div>
                  <IoCloseOutline />
               </div>
            ))}
         </div>
      </div>
   );
};

export default TaskPopUp;
