import './App.css'
import {useState} from "react";
import TaskForm from "./TaskForm.tsx";
import TaskItem  from "./TaskItem.tsx";

interface Task {
    id:number;
    text: string;
}

const App = () => {

    const [tasks, setTasks] = useState<Task[]>(() =>{
        const savedTasks = localStorage.getItem("tasks");
        if (savedTasks){
            return JSON.parse(savedTasks);
        } else {
            return [
                {id: 1, text: "Get groceries"},
                {id: 2, text: "Make dinner"},
                {id: 3, text: "Go to Gym"},

            ];
        }
    });

    const handleChanges = (text: string) => {
        setTasks([...tasks, {id: Date.now(), text}]);
    }

    const handleDelete = (id: number) => {
        const confirmed = window.confirm("Are you sure you want delete this task? ");
        if(confirmed){
        setTasks(tasks.filter((task) => task.id !== id));
        }
    };

    return (
        <>
            <TaskForm onAdd={handleChanges}/>
            <ul className="task-list">
                {tasks.map((task) => (
                    <TaskItem key={task.id} task={task} onDelete={handleDelete}/>
                ))}
            </ul>
        </>
    );
};

export default App
