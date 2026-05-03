import './TaskForm.css'
import {useState} from "react";

interface Props {
    onAdd: (text:string) => void;
}

const TaskForm = ({ onAdd }: Props) => {

    const[value, setValue] = useState<string>("");

    const handleSubmit = (e: React.FormEvent) =>{
        e.preventDefault()

        if(!value.trim()) return;
        onAdd(value);
        setValue("");
    }

    return (
        <form className='formEl' onClick={handleSubmit}>
            <input value={value}
              placeholder='Add new task'
              onChange={(e)=>
                  setValue(e.target.value)}
            />
            <button type="submit">Add</button>
        </form>
    );
};

export default TaskForm;