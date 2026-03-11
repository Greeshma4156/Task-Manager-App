import { useState } from "react";

function StateDemo(){
    //State
    //premeetive
    let [counter,setCounter]=useState(10) //it helps to rerenders 
    //array
    let [marks,setMarks]=useState([1,2,3,4])
    //object
    let [user,setUser]=useState({email:"test@mail.com"})

    const increment=()=>{
        // setCounter(counter+1);  //rerendering
        setCounter(prev=>prev+1)
        setCounter(prev=>prev+1)
        setCounter(prev=>prev+1)
    };

    const decrement=()=>{
        setCounter(counter-1);  
    };

    const reset=()=>{
        setCounter(0);
    }

    //add marks at end
    const addMarksEnd=()=>{
        setMarks([...marks,123]); //spread operator -it copies the original array and adds new value to it(creates copy of object and triggers rerendering)
    }

    //add marks in front
    const addMarksFront=()=>{
        setMarks([123,...marks]); 
    }

    //add marks in b/t
    const addMarksBtw=(index,value)=>{
         setMarks(prev => [
        ...prev.slice(0, index),
        value,
        ...prev.slice(index)
    ]);
    }

    //delete at end
    const deleteAtEnd = () => {
    setMarks(prev => prev.slice(0, -1));
    };

    //delete a mark
    const deleteMark=(index)=>{
        let result=marks.filter((m,i)=>i!=index)
        setMarks(result)
    }

    //add property
    const updateUser=()=>{
        setUser({...user,city:"hyd"})
    }

    //delete property
    const deleteProperty=()=>{
        let {age,...rest}=user
        setUser(rest)
    }

    return(
        <div>
            <p className="text-4xl mt-10">Counter : {counter}</p>
            <button onClick={increment} className="bg-blue-300 px-5 py-2 mt-5 me-3">+</button>
            <button onClick={decrement} className="bg-blue-300 px-5 py-2 mt-5 me-3">-</button>
            <button onClick={reset} className="bg-red-600 px-5 py-2 mt-5">Reset</button>

            <h1>Marks</h1>
            {
                marks.map((m,index)=><p key={index} className="text-4xl">{m}</p>)
            }
            <button onClick={addMarksEnd} className="bg-orange-500 px-5 py-2 mt-5">Add End</button>
            <button onClick={addMarksFront} className="bg-orange-500 px-5 py-2 mt-5">Add Front</button>
            <button onClick={()=>addMarksBtw(3,123)} className="bg-orange-500 px-5 py-2 mt-5">Add Between</button>
            <button onClick={deleteAtEnd} className="bg-orange-500 px-5 py-2 mt-5">delete end</button>
            <button onClick={deleteMark} className="bg-orange-500 px-5 py-2 mt-5">delete Mark</button>
         

            <h1>User</h1>
            {
                
                Object.values(user).map((v,index)=><p key={index}>{v}</p>)
            
            }
            <button onClick={deleteProperty} className="bg-orange-500 px-5 py-2 mt-5">delete Property</button>

        </div>
        
    )
}

export default StateDemo