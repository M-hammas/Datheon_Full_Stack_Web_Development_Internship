import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCDnwj_JpaZt0FTJoEaWMBasZk59kwrt_w",
  authDomain: "ultra-commerce-53147.firebaseapp.com",
  projectId: "ultra-commerce-53147",
  storageBucket: "ultra-commerce-53147.firebasestorage.app",
  messagingSenderId: "1017768262281",
  appId: "1:1017768262281:web:b484017e459422bee1e458",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export default app;