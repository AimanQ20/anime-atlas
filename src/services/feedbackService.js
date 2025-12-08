import { collection, addDoc, serverTimestamp } from 'firebase/firestore'
import { db } from './firebaseConfig'

export async function saveFeedback(feedbackObj) {
  try {
    if (!feedbackObj.name || !feedbackObj.email || !feedbackObj.message) {
      throw new Error('Missing required fields: name, email, and message are required')
    }

    if (
      feedbackObj.name.trim() === '' ||
      feedbackObj.email.trim() === '' ||
      feedbackObj.message.trim() === ''
    ) {
      throw new Error('All fields must not be empty')
    }

    const docRef = await addDoc(collection(db, 'feedback'), {
      name: feedbackObj.name.trim(),
      email: feedbackObj.email.trim(),
      message: feedbackObj.message.trim(),
      timestamp: serverTimestamp() 
    })

    return docRef.id
  } catch (error) {

    console.error('Error saving feedback to Firestore:', error)
    throw error
  }
}

