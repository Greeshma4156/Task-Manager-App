import React from 'react'

function TasksCount({tasks}) {

    console.log(tasks)
  return (
    <div>
        
        <h3 className='text-5xl text-red-700 mb-5'>Tasks Count</h3>
        <p>{tasks.length}</p>
  
        </div>
  )
        
}

export default TasksCount