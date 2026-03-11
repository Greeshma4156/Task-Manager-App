import { useForm } from "react-hook-form"

function AddTasks({addNewTasks}) {

  const {register, handleSubmit} = useForm()  

  const onFormSubmit = (taskObj)=>{
    console.log(taskObj)
    addNewTasks(taskObj)
  }

  return (
    <div>
        <h3 className="text-5xl text-red-700">Add Tasks</h3>
        <form onSubmit={handleSubmit(onFormSubmit)}>
            <div>
            <input type="text" {...register("taskName")} placeholder="Add new Task" className="border-2 mb-6 mt-4"/>
            </div>
            <button className="bg-blue-400 border-2 mt- px-10 py-2">Add</button>
        </form>
    </div>
  )
}

export default AddTasks