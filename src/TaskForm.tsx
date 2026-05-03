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
            <input value={userValue}
              placeholder='Add new task'
              onChange={(e)=>
                  setValue(e.target.value)}
            />
            <button type="submit">Add</button>
        </form>
    );
};

export default TaskForm;