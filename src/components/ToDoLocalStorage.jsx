import React, { useEffect, useState } from 'react'

const ToDoLocalStorage = () => {
    const[task, setTask] =useState("");
    const[tasks,setTasks] =useState([]);

    useEffect(()=>{
        const saved=JSON.parse(localStorage.getItem("tasks"));

        if(saved){
            setTasks(saved);
        } 
    },[]);

    //saved task
    const addTask = ()=>{
        const newTask =[...tasks, task];
        setTasks(newTask);
        localStorage.setItem("tasks",JSON.stringify(newTask));
        setTask("");
    }
  return (
    <div className='container'>
        <div className="row">
            <div className="col-md-6 border-primary p-4">
                <input
                value={task}
                className='form-control'
                onChange={(e) => setTask(e.target.value)}
                />
                <button className='btn btn-primary' onClick={addTask}>Add Task</button>
                <ul>
                    {tasks.map((t,i) =>(
                        <li key={i}>{t}</li>
                    ))}
                </ul>
            </div>
        </div>
    </div>
  )
}

export default ToDoLocalStorage