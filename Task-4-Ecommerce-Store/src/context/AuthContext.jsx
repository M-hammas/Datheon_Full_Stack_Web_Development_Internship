import {
  createContext,
  useEffect,
  useState,
} from "react";

import { auth } from "../firebase/firebase";

import {

  onAuthStateChanged,

  createUserWithEmailAndPassword,

  signInWithEmailAndPassword,

  signOut,

  sendPasswordResetEmail,

  GoogleAuthProvider,

  FacebookAuthProvider,

  GithubAuthProvider,

  signInWithPopup,

  updateProfile,

} from "firebase/auth";

export const AuthContext =
  createContext();

const googleProvider =
  new GoogleAuthProvider();

const facebookProvider =
  new FacebookAuthProvider();

const githubProvider =
  new GithubAuthProvider();

function AuthProvider({ children }) {

  const [currentUser,
    setCurrentUser] =
    useState(null);

  const [loading,
    setLoading] =
    useState(true);

  async function register(

    name,

    email,

    password

  ) {

    const userCredential =
      await createUserWithEmailAndPassword(

        auth,

        email,

        password

      );

    await updateProfile(

      userCredential.user,

      {

        displayName: name,

      }

    );

    setCurrentUser({

      ...userCredential.user,

      displayName: name,

    });

    return userCredential;

  }

  function login(

    email,

    password

  ) {

    return signInWithEmailAndPassword(

      auth,

      email,

      password

    );

  }

  function logout() {

    return signOut(auth);

  }
    function resetPassword(email) {

    return sendPasswordResetEmail(

      auth,

      email

    );

  }

  function googleLogin() {

    return signInWithPopup(

      auth,

      googleProvider

    );

  }

  function facebookLogin() {

    return signInWithPopup(

      auth,

      facebookProvider

    );

  }

  function githubLogin() {

    return signInWithPopup(

      auth,

      githubProvider

    );

  }

  useEffect(() => {

    const unsubscribe =
      onAuthStateChanged(

        auth,

        (user) => {

          setCurrentUser(user);

          setLoading(false);

        }

      );

    return unsubscribe;

  }, []);

  const value = {

    currentUser,

    register,

    login,

    logout,

    resetPassword,

    googleLogin,

    facebookLogin,

    githubLogin,

  };
    return (

    <AuthContext.Provider value={value}>

      {!loading && children}

    </AuthContext.Provider>

  );

}

export default AuthProvider;