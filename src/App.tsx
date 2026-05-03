import './App.css'
import {useState} from "react";
import TaskForm from "./TaskForm.tsx";
import TaskItem  from "./TaskItem.tsx";

interface Task {
    id:number;
    text: string;
}

const App = () => {

    const [tasks, setTasks] = useState<Task[]>([]);

    const handleChanges = (text: string) => {
        setTasks([...tasks, {id: Date.now(), text}]);
    }

    const handleDelete = (id: number) => {
        setTasks(tasks.filter((task) => task.id !== id));
    };

    return (
        <>
            <TaskForm onAdd={handleChanges}/>
            <ul>
                {tasks.map((task) => (
                    <TaskItem key={task.id} task={task} onDelete={handleDelete}/>
                ))}
            </ul>
        </>
    );
};

export default App
