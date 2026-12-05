import { collection, doc, getDocs, addDoc, setDoc, deleteDoc } from 'firebase/firestore'
import { db } from '@/firebase'
import { Result } from '@/models/Result.js'

/**
 * Firestore calls for users/{uid}/times.
 */
export class ResultsApi {
  static col(uid) { return collection(db, 'users', uid, 'results') };

  /** @returns {Promise<Result[]>} */
  static async list(uid) {
    const snap = await getDocs(this.col(uid));
    return snap.docs.map(d => Result.createFromFirestore(d.id, d.data()));
  }

  /** Creates (no id) or updates (has id). Returns the saved event. */
  static async save(uid, result) {
    if (result.id) {
      await setDoc(doc(this.col(uid), result.id), result.toFirestore());
    } else {
      result.id = (await addDoc(this.col(uid), result.toFirestore())).id;
    }
    return result;
  }

  static remove(uid, eventId) { return deleteDoc(doc(this.col(uid), eventId)) }
}