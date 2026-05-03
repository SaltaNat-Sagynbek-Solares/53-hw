import './TaskForm.css'
import {useState} from "react";

interface Props {
    onAdd: (text:string) => void;
}

const TaskForm = ({ onAdd }: Props) => {

    const[userValue, setValue] = useState<string>("");

    const handleSubmit = (e: React.FormEvent) =>{
        e.preventDefault()

        if(!userValue.trim()) return;
        onAdd(userValue);
        setValue("");
    }

    return (
        <form className='formEl' onClick={handleSubmit}>
            <h1 className="title">Add a new task</h1>
            <input className="inputEl" value={userValue}
              placeholder='Add new task'
              onChange={(e)=>
                  setValue(e.target.value)}
            />
            <button className="addBtn" type="submit">Add</button>
        </form>
    );
};

export default TaskForm;