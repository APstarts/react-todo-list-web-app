import React, { useEffect, useState } from 'react'
import axios from 'axios';

function Dashboard() {
    const [task, setTask] = useState("");
    const [visible, setVisible] = useState(false);
    const [tasks, setTasks] = useState([]);

    useEffect(() => {
        // Fetch tasks from the database (db.json)
        const fetchTasks = async () => {
            try {
                const response = await axios.get('http://localhost:3000/tasks');
                setTasks(response.data); // Assuming you want to set the first task               
                console.log(response.data); // Log the tasks to the console
            } catch (error) {
                console.error('Error fetching tasks:', error);
            }
        }
        fetchTasks();
    },[]);

    function handleDelete(id) {
        try {
            
            axios.delete(`http://localhost:3000/tasks/${id}`)
    
            setTasks(prevTasks => prevTasks.filter(task => task.id !== id));
        } catch (error) {
            console.log(`Error deleting task with index ${index}:`, error);
        }
    }

    async function handleAdd(e) {
        e.preventDefault();
        if (!task) return; // Prevent adding empty tasks
        const ntask = e.target.task.value;
        const newTask = { ntask, status: false }; // Create a new task
        const result = await axios.post('http://localhost:3000/tasks', newTask);
        console.log(result.data); // Log the newly added task
        setTasks(prevTasks => [...prevTasks, result.data]); // Update the tasks state with the new task
        setTask(""); // Clear the input field
    }

    async function handleUpdate(id) {
        const taskToUpdate = tasks.find(task => task.id === id);
        const updating = await axios.patch(`http://localhost:3000/tasks/${id}`, {
            status: !taskToUpdate.status // Toggle the status)
        });
        console.log(updating.data); // Log the updated task
        setTasks(prevTasks => prevTasks.map(task => task.id === id ? updating.data : task)); // Update the tasks state with the updated task
    }

     // Calculate progress
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(task => task.status).length;
    const completionPercent = totalTasks === 0 ? 0 : (completedTasks / totalTasks) * 100;
  return (
    <div className='relative'>
        <div className='flex justify-around'>
            <h1 className='font-bold text-2xl text-center'>Your tasks here..</h1>
            {/* <button className='border border-gray-300 text-2xl px-2 py-1 rounded-md hover:shadow-2xl cursor-pointer'>=</button> */}
        
        </div>
        <button onClick={() => setVisible(true)} className='fixed bottom-2 right-2 bg-blue-500 text-white text-2xl rounded-full hover:bg-blue-600 cursor-pointer py-3 px-5'>+</button>
        {/* popup */}
        {visible && (
            <div className='fixed inset-0 flex items-center justify-center bg-black/20 dark:bg-gray-800 h-screen backdrop-blur-md z-50'>
            <div className='relative w-2xl bg-gray-200 dark:bg-gray-900 rounded-md shadow-lg overflow-hidden border border-gray-300'>
                <button onClick={() => setVisible(false)} className='absolute top-2 right-2 px-2 rounded-full border border-gray-300 hover:bg-red-600 hover:text-white cursor-pointer'>X</button>
                <form onSubmit={handleAdd} className='flex flex-col gap-2 p-5'>
                    <label className='font-bold'>List of tasks</label>
                    <input className='border border-gray-300 p-2 rounded-md' type="text" name="task" placeholder='Write your task here...' value={task} onChange={(e) => setTask(e.target.value)} />
                    <button className='bg-blue-500 text-white rounded-md w-max p-2 hover:bg-blue-600 cursor-pointer' type="submit">Add Task</button>
                </form>
            </div>
        </div>
        )}

        {/* end of popup */}
        <div className='flex flex-col items-center justify-center mt-10'>
            <div className='border border-gray-300 rounded-md p-5 mt-5 flex flex-col w-3xl'>
                <h2 className='font-bold mb-5'>Today's tasks</h2>
                {/* progress bar */}
                <div className='w-full bg-gray-100 rounded-md mb-2'>
                    <div style={{width: `${completionPercent}%`}} className={`${completionPercent < 30 ? `bg-red-400` : completionPercent < 70 ? `bg-yellow-300` : `bg-green-300`} rounded-md h-max flex items-center justify-end pr-2 text-white font-bold`}>
                        {completionPercent}%
                    </div>
                </div>
                <div className=''>
                    <ul>
                        {tasks.map((task, index) => (
                            <li key={index} className='grid grid-cols-4 p-2 border-b border-gray-200'>
                                <span>{task.ntask}</span>
                                <span className='text-gray-500'>{task.status ? "Completed" : "Pending"}</span>
                                <button className='text-blue-500 hover:text-blue-700' onClick={() => handleUpdate(task.id)}>
                                    {task.status ? "Undo" : "Complete"}</button>
                                <button className='text-red-500 hover:text-red-700' onClick={() => handleDelete(task.id)}>Delete</button>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
        
    </div>
  )
}

export default Dashboard