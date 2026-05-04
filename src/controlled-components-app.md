# what is form handeling?

1. form handeling is used to handle form in put state via state and stored that data or save that data or print that data via form i.e called form handeling.
2. form handeling is used to take a input form user and print dynamic that informations.

**types of form handeling in react js**
1. controlled components
     1. controlled components handel data and stored data via useState() hooks
     2. values binds input via state
     3. state is mutable
     4. Onchange() updates the state
     5. React js is used controlled components almost to from handeling
     
     **Example**
     ``` javascript
     import React, {useState} from 'react'

     // create function

     function myFunction()
     {
          // destructuring of state
          const [data,setData] = useState({
               name:"",
               email:""
          });

          // create a form handeling function
          const handelChangeForm=(e)=>{
               // prevent the form from refresh
               e.preventDefault();

               const {name , values} = e.target;
               
               // update the input data
               setData({
                    ...data,
                    [name]:values
               }) 
          }

          // create a form hendeling Data
          const addFormData=(e)=>{
               e.preventDefault();
               console.log(data)
          }

         
          return(
               <>
                    <form>
                    name: <input type="text" name="name" value="{data.name}" onChange="{handelChangeForm}" /> <br/><br/>
                    email: <input type="text" name="email" value="{data.email}" onChange="{handelChangeForm}" />
                    </form>
               </>
          )

     }
     ```


2. uncontrolled components