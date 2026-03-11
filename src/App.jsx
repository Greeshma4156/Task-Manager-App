import './App.css';
import Test1 from './components/Test1.jsx';
import Test2 from './components/Test2.jsx';
import StateDemo from './components/StateDemo.jsx';
import FormDemo from './components/FormDemo.jsx';
import RegisterationForm from './components/RegistrationForm.jsx';
import TaskManager from './components/TaskManager.jsx';
import SideEffects from './components/SideEffects.jsx';

function App(){

  //return a react element(mandatory)
  return(
    <div className='text-center border-2 p-24 bg-green-200'>

      
      <TaskManager/>
    </div>
  )
}

export default App;