import {
  createUserWithEmailAndPassword, signInWithEmailAndPassword, signInWithPopup,
  GoogleAuthProvider, signOut, onAuthStateChanged, updateProfile,
} from 'firebase/auth'
import { auth } from '@/firebase'

/** All Firebase Authentication calls live here (no Vue code). */
export class AuthApi {
  /** @param {string} email @param {string} password @returns {Promise<import('firebase/auth').User>} */
  static async signIn(email, password) {
    return (await signInWithEmailAndPassword(auth, email, password)).user
  }

  /** Creates the account and sets its display name. */
  static async signUp(email, password, displayName) {
    const { user } = await createUserWithEmailAndPassword(auth, email, password)
    if (displayName) await updateProfile(user, { displayName })
    return user
  }

  static async google() {
    return (await signInWithPopup(auth, new GoogleAuthProvider())).user
  }

  static signOut() { return signOut(auth) }

  /** @param {Function} cb called with the Firebase user or null. @returns {Function} unsubscribe */
  static onChange(cb) { return onAuthStateChanged(auth, cb) }

  /** Turns a Firebase error into a friendly message. */
  static friendlyError(err) {
    const map = {
      'auth/invalid-credential': 'Email or password is wrong.',
      'auth/email-already-in-use': 'That email already has an account.',
      'auth/weak-password': 'Use at least 6 characters for the password.',
      'auth/invalid-email': 'That email address does not look right.',
      'auth/popup-closed-by-user': 'Google sign-in was closed before it finished.',
    }
    return map[err?.code] || 'Something went wrong. Please try again.'
  }
}