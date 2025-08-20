import { initializeApp } from "firebase/app"
import { getAuth, GoogleAuthProvider, GithubAuthProvider } from "firebase/auth"

const firebaseConfig = {
    apiKey : "AIzaSyDC0nAaPwb0nbj-aWC_g_yg49QMCMm6FGw",
    authDomain : "reactoauth-15927.firebaseapp.com",
    projectId : "reactoauth-15927",
    storageBucket : "reactoauth-15927.firebasestorage.app",
    messagingSenderId : "1041340734320",
    appId : "1:1041340734320:web:901804ebee56223ce3cdb5"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();
const githubProvider = new GithubAuthProvider();


export { auth, googleProvider, githubProvider };