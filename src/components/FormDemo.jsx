import { useForm } from "react-hook-form"

function FormDemo(){

    const {register,handleSubmit,formState:{errors}}=useForm()


    //form submission
    const submitForm=(obj)=>{
        console.log(obj)
    }


    return(
        <div>
            <h1>Form</h1>
            <form onSubmit={handleSubmit(submitForm)}>
                <div className="mb-3">
                    <input type="text" {...register("username",{required:true, minLength:4})} placeholder="Username" className="border-2"/>
                    {
                        errors.username?.type==='required' && <p className="text-red-500">UserName Required</p>
                    }
                    {
                        errors.username?.type==='minLength' && <p className="text-red-500">Minimum Length should be 4</p>
                    }
                </div>
                <div className="mb-3">
                    <input type="email" {...register("email",{required:true, })} placeholder="Email" className="border-2" />
                    {
                        errors.username?.type==='required' && <p className="text-red-500">email Required</p>
                    }
                </div>
                <div>
                    <button type="Submit" className="bg-blue-400" name="" id="" placeholder="Username" ></button>
                </div>
            </form>
        </div>
    )

}
export default FormDemo