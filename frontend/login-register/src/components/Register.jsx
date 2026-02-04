import { useState } from 'react'

function Register(){
    const [name1, setName1] = useState('');
    const [name2, setName2] =useState('');
    const [email, setEmail]= useState('');
    const [password1, setPassword1]=useState('');
    const [password2, setPassword2]=useState('');

    return(
        <>

        <form style={styles.form}>
            <h2 style={styles.h2}>
                Registration Form
            </h2>

         <label style={styles.label}>First Name</label>
            <input
            type="text"
            value={name1}
            placeholder="Enter Firstname"
            onChange={(e) => setName1(e.target.value)}
            style={styles.input}
            required
            />

            <label style={styles.label}>Second Name</label>
            <input
            type="text"
            value={name2}
            placeholder="Enter Secondname"
            onChange={(e)=>setName2(e.target.value)}
            style={styles.input}
            required
            />

            <label style={styles.label}>Email Address</label>
            <input
            type="email"
            value={email}
            placeholder="Enter Email"
            onChange={(e) =>setEmail(e.target.value)}
            style={styles.input}
            required
            />

            <label style={styles.label}> Password</label>

            <input
            type="password"
            value={password1}
            placeholder="Password"
            onChange={(e)=>setPassword(e.target.value)}
            style={styles.input}
            required

            />

            <label style={styles.label}> Confirm Pasword</label>

            <input
            type="confim password"
            value={password2}
            placeholder="confirm password"
            onChange={(e)=>setpassword2(e.target.value)}
            style={styles.input}
            required
            
            
            />


            
<button 
  type='submit'
  style={{
    height: "20px",
    width: "200px",
    backgroundColor: "#4CAF50",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "12px",
    fontWeight: "bold",
    letterSpacing: "0.5px",
  }}
>
  SUBMIT
</button>
           



            
        </form>

        </>
    )

}

const styles={
    label: {
        fontWeight:"bold",
        color: "purple",
        fontSize:'20px',
        
    },
   
      input: {
        height: "20px",
        width: "200px",

      },

      form: {
        display: "flex",
        flexDirection: "column",
       /* textAlign: "center", */
        alignContent: "center",
        justifyContent: "center",
        gap: "20px"
        
      },

      h2: {
        fontSize: "50px",
        color: "green"


      }
    
    
     

      }
    


    




export default Register;