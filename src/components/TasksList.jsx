import React from 'react'

function TasksList({tasks}) {
  return (
    <div>
        <h3 className='text-5xl text-red-700 mb-5'>List Of Tasks</h3>

        {
            tasks.length === 0? (<p className='text-3xl text-blue-500'>Empty</p>):
            tasks.map((taskObj,index)=>(
            <p className='text-2xl' key={index}>{taskObj.taskName}</p>))
        }
    </div>
  )
}

export default TasksList