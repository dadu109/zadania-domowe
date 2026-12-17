import firebase from "firebase/compat/app"
import "firebase/compat/auth";
import "firebase/compat/firestore";

const app = firebase.initializeApp(
    {
        apiKey: import.meta.env.REACT_APP_FIREBASE_KEY,
        authDomain: import.meta.env.REACT_APP_FIREBASE_DOMAIN,
        databaseURL: import.meta.env.REACT_APP_FIREBASE_DATABASE,
        projectId: import.meta.env.REACT_APP_FIREBASE_PROJECT_ID,
        storageBucket: import.meta.env.REACT_APP_FIREBASE_STORAGE_BUCKET,
        messagingSenderId: import.meta.env.REACT_APP_FIREBASE_SENDER_ID,
        appId: import.meta.env.REACT_APP_FIREBASE_APP_ID,
        measurementId: import.meta.env.REACT_APP_FIREBASE_MEASUREMENT_ID
    }
);

export default app;