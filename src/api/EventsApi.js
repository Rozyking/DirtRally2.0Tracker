import { collection, doc, getDocs, addDoc, setDoc, deleteDoc } from 'firebase/firestore'
import { db } from '@/firebase'
import { RallyEvent } from '@/models/RallyEvent'

/**
 * Firestore calls for users/{uid}/events. 
 */
export class EventsApi {
  static col(uid) { return collection(db, 'users', uid, 'events') };

  /** @returns {Promise<RallyEvent[]>} */
  static async list(uid) {
    const snap = await getDocs(this.col(uid));
    return snap.docs.map(d => RallyEvent.createFromFirestore(d.id, d.data()));
  }

  /** Creates (no id) or updates (has id). Returns the saved event. */
  static async save(uid, event) {
    if (event.id) {
      await setDoc(doc(this.col(uid), event.id), event.toFirestore());
    } else {
      event.id = (await addDoc(this.col(uid), event.toFirestore())).id;
    }
    return event;
  }

  static remove(uid, eventId) { return deleteDoc(doc(this.col(uid), eventId)) };
}