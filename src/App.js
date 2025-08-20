import React from "react";
import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider, githubProvider } from "./firebaseConfig";


function App() {

  const loginWithGoogle = async () => {
    try{
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      alert(`Welcome ${user.displayName}`);
    }catch(error)
    {
      alert(error.message);
    }
  };

  const loginWithGithub = async() => {
    try{
      const result = await signInWithPopup(auth, githubProvider);
      const user = result.user;
      alert(`Welcome ${user.displayName}`);
    }catch(error)
    {
      alert(error.message);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px"}}>
      <h1>OAuth Login</h1>
      <button onClick={loginWithGoogle}>Login With Google</button>
      <br></br>
      <button onClick={loginWithGithub}>Login With Github</button>
    </div>
  );
}

export default App;