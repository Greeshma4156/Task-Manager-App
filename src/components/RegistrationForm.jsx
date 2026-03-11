import { useForm } from "react-hook-form";
import { useState } from "react";

function RegisterationForm(){
    const {register,handleSubmit,setError,formState:{errors}}=useForm()

    const [users,setUser]=useState([])

    //form submission
    const submitForm=(obj)=>{
        

        //the date is not after 2020
        setError("dob",{
            type:"manual",
            message:"the date should be after 2020"
        })

        //update user state
        setUser([...users,obj])
    }
return(
    <div className="bg-pink-400">
        <h2>User Registration Form</h2>
        <form onSubmit={handleSubmit(submitForm)}>
            <div className="mb-3">
                <input type="text" {...register("firstname",{required:true, minLength:4, maxLength:6})} placeholder="Enter First Name" className="border-2 bg-gray-200"/>
                    {
                        errors.firstname?.type==='required' && <p className="text-red-600">First Name Required</p>
                    }
                    {
                        errors.firstname?.type==='minLength' && <p className="text-red-600">Minimum Length should be 4</p>
                    }
                    {
                        errors.firstname?.type==='maxLength' && <p className="text-red-600">Maximum Length should be 6</p>
                    }
            </div>
            <div className="mb-3">
                <input type="text" {...register("lastname",{required:true, minLength:4, maxLength:6})} placeholder="Enter Last Name" className="border-2 bg-gray-200"/>
                {
                        errors.lastname?.type==='required' && <p className="text-red-500">Last Name Required</p>
                    }
                    {
                        errors.lastname?.type==='minLength' && <p className="text-red-500">Minimum Length should be 4</p>
                    }
                    {
                        errors.lastname?.type==='maxLength' && <p className="text-red-500">Maximum Length should be 6</p>
                    }
            </div>
            <div className="mb-3">
                    <input type="email" {...register("email",{required:true})} placeholder="Enter Email" className="border-2  bg-gray-200" />
                
            </div>
            <div className="mb-3">
                <input type="date" {...register("dob",{required:true,min:"01-01-2020"})}  placeholder="Enter Date Of Birth"  className="border-2  bg-gray-200"/>
                {
                        errors.dob?.type==='required' && <p className="text-red-600">dob Required</p>
                    }
                    {
                        errors.dob?.type==='minLength' && <p className="text-red-600">the </p>
                    }
            </div>   
            <div>
                <button type="Submit" className="bg-yellow-400">Add New User</button>
            </div>    
        </form>

        {/*table */}
        <h1>List of Users</h1>
        <table className="w-full border-2 border-collapse">
            <thead>
                <tr>
                    <th className="border">Fist Name</th>
                    <th className="border">Last Name</th>
                    <th className="border">Email</th>
                    <th className="border">Date Of Birth</th>
                </tr>
            </thead>
            <tbody>
                {
                    users.map((userobj)=>(
                    <tr>
                        <td className="border">{userobj.firstname}</td>
                        <td className="border">{userobj.lastname}</td>
                         <td className="border">{userobj.email}</td>
                        <td className="border">{userobj.dob}</td>
                    </tr>))
                }
                
            </tbody>
        </table>
    </div>
)
   
}
export default RegisterationForm