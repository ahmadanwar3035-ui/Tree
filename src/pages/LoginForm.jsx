import React from 'react'
// import bg1 from "../images/bg.png";
import union1 from "../images/Union.png";
import { useNavigate } from "react-router-dom";
// import union2 from "../images/input.png";

function LoginForm() {
  const navigate = useNavigate()
  const handleRedirect = (path) =>{
    navigate(path)

  }
  return (
    <>
    <section className='login-bg' >
      <div className='main-flex-login' >
        <img className='union-img' src={union1}/>
        <h1 className='tree-union'>tree</h1>
        <p className='art-design'>Art · Music · Business · Culture</p>
        <p className='social-art'>The Social Atlantis</p>
       <div className='input-flex'>
        <button className='signup-btn'>Sign up</button>
        <button onClick={()=>handleRedirect('/email')}  className='signup-btn2'>Login</button>
       </div>
     <p className='contiinuing'>By continuing, you agree to Tree's <span className='span-term'> Terms of Service </span>and acknowledge you've read our <span className='span-term' > Privacy Policy </span></p>
      </div>
    </section>
    
    
    </>
  )
}

export default LoginForm
