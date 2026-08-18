// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAZRP281FwoIt8YgdzQ0AiUPMdJWggD-4A",
  authDomain: "suchona-ca87a.firebaseapp.com",
  projectId: "suchona-ca87a",
  storageBucket: "suchona-ca87a.firebasestorage.app",
  messagingSenderId: "230286765410",
  appId: "1:230286765410:web:46261084bf3cc77fce103b",
  measurementId: "G-D5MZKBG8K7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);