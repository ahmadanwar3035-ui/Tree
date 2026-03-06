import React, { useState } from 'react'
import { useNavigate } from "react-router-dom";
import {login} from '../store/api/auth';
import { ToastContainer, toast } from "react-toastify";
function Email() {
     const navigate = useNavigate()
     const [username, setUsername] = useState('');
     const [password, setPassword] = useState('');
 
  const handleUsernameChange = (e)=> {
    setUsername(e.target.value)
    
  }
 
  const handlePasswordChange = (e)=> {
    setPassword(e.target.value)
  }


  const handleClick =async(e)=> {
    e.preventDefault()
    const data = await login({username, password}); 
    if(data.accessToken){
      window.localStorage.setItem("accessToken", data.accessToken)
      handleRedirect("/land")
    } else{
     toast.error  (data.message);
    }
  }

  const handleRedirect = (path) =>{
  
    navigate(path)
  }
    
  return (      
    <>
      <ToastContainer />
      <section className='login-bg'>
          
            <form >
             <label className='label-name' for="fname"></label><br/>
              <input className='input-txt' type="text" placeholder='Username' id="fname" name="fname" onChange={handleUsernameChange}/>
               <label className='label-name' for="fname"></label><br/><br/>
              <input className='input-txt' type="password" placeholder='Password' id="fname" name="fname" onChange={handlePasswordChange}/>

               <p className='contiinuing1'>By continuing, you agree to Tree's <span className='span-term'> Terms of Service </span>and acknowledge you've read our <span className='span-term' > Privacy Policy </span></p>
                <button  onClick={handleClick} className='signup-btn11'>Login</button>
              </form>
             
          
           
            
      </section>
    </>
  )
}

export default Email

