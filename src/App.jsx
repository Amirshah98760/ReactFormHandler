import React from 'react'
// import TodoApp  from './components/TodoApp'
import FormHandler from './components/FormHandler'

const App = () => {
  
  // function handlesubmit(e){
  //   e.preventDefault();
  //   const name = e.target.name.value;
  //   const pass = e.target.pass.value;
  //   e.target.reset();
  //   console.log("Name:", name);
  //   console.log("Password:", pass);}
  return (
<>
{/* <form onSubmit={handlesubmit}>
  <label htmlFor="name">Name:   
  <input type="text" id="name" placeholder='Enter your Name:' />
 </label> <br />
  <label htmlFor="pass">Password:</label>
  <input type="password" id="pass" placeholder='Enter your Password:' />
  <br />
  <input type="submit" value="Submit" />
</form> */}
{/* <TodoApp /> */}
{/* <FormHandler  /> */}
  <FormHandler  />
</>
  )
}

export default App