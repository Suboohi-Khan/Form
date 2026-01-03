import React, { useState } from 'react'



const Form = () => {
    const [formData, setFormData] = useState(true)
  return (

    <div className='form-container'>
      <h1>{formData ? "Login" : "SignUp"}</h1>

      <form>
        {!formData && (
          <input type="text" placeholder="Enter your name" />
        )} <br />

        <input type="email" placeholder="Enter email" /><br />
        <input type="password" placeholder="Enter password" /> <br />

        <button className='button'>
          {formData ? "Login" : "Signup"}
        </button>
        </form>
        <p>
            {formData ? "Dont Have an account " :"Already have an acount "}
            <span style={{color: "blue"}}>
                <p style={{color:"blue"}} onClick={() => setFormData(!formData)}>{formData ? "SignUp" : "Login"}</p>
            </span>
        </p>
    </div>
 
  )
}

export default Form
