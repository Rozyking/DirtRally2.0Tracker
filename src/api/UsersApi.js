import { doc, getDoc, setDoc } from 'firebase/firestore'
import { db } from '@/firebase'
import { UserProfile } from '@/models/UserProfile'

/** Firestore calls for users/{uid}. */
export class UsersApi {
  /** @returns {Promise<UserProfile|null>} */
  static async get(uid, email = '') {
    const snap = await getDoc(doc(db, 'users', uid))
    return snap.exists() ? UserProfile.createFromFirestore(uid, snap.data(), email) : null
  }

  static save(profile) {
    return setDoc(doc(db, 'users', profile.id), profile.toFirestore(), { merge: true })
  }
}