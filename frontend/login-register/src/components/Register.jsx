import { useState } from 'react'

function Register(){
    const [name1, setName1] = useState('');
    const [name2, setName2] =useState('');
    const [email, setEmail]= useState('');
    const [password, setPassword]=useState('');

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

            <label style={styles.label}>Password</label>

            <input
            type="password"
            value={password}
            placeholder="Password"
            onChange={(e)=>setPassword(e.target.value)}
            style={styles.input}
            required

            />

            <button type='submit'>SUBMIT</button>




            
        </form>

        </>
    )

}

const styles={
    label: {
        fontWeight:"bold",
        color: "purple",
        fontSize:'20px'
        
    },
  
      input: {
        height: "20px",
        width: "400px",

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
        fontSize: "50px"

      }


    


}

export default Register;