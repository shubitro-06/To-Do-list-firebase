// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCSpwm4eHBsRpZ9V6hYIWSxUyh6y-5xlYo",
  authDomain: "todo-list-f62cf.firebaseapp.com",
  databaseURL: "https://todo-list-f62cf-default-rtdb.firebaseio.com",
  projectId: "todo-list-f62cf",
  storageBucket: "todo-list-f62cf.firebasestorage.app",
  messagingSenderId: "32787169754",
  appId: "1:32787169754:web:abe3d24564d67a23ea40e3",
  measurementId: "G-0SBHR9ZW2S"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export default firebaseConfig;