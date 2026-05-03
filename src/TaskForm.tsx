import './TaskForm.css'
import {useState} from "react";

interface Props {
    onAdd: (text:string) => void;
}

const TaskForm = ({ onAdd }: Props) => {

    const[value, setValue] = useState<string>("");

    const handleSubmit = () =>{

        if(!value.trim())
            return;
        onAdd(value);
        setValue("");
    }

    return (
        <form className='formEl'>
            <input value={value}
              placeholder='Add new task'
              onChange={(e)=>
                  setValue(e.target.value)}
            />
            <button onClick={handleSubmit}>Add</button>
        </form>
    );
};

export default TaskForm;