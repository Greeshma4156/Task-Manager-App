import { useState } from "react"
import AddTask from "./AddTask"
import TasksCount from "./TasksCount"
import TasksList from "./TasksList"


function TaskManager() {

    let [tasks,setTasks]=useState([]);

    //add new task
    const addNewTasks=(taskObj)=>{
        setTasks([...tasks,taskObj])
    }

  return (

    <div>
        <h1 className="text-7xl ">TaskManager</h1>
        <div className="flex justify-around mt-30">
            <AddTask addNewTasks={addNewTasks}/>
            <TasksList tasks={tasks}/>
            <TasksCount tasks={tasks}/>
        </div>
    </div>
  )
}

export default TaskManager