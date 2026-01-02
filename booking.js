import { db } from './firebase-config.js';
import { collection, query, where, getDocs } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

export async function getAvailableSlots(salonId, date) {
    const q = query(collection(db, "bookings"), 
              where("salonId", "==", salonId), 
              where("date", "==", date));
    
    const snapshot = await getDocs(q);
    const bookedSlots = snapshot.docs.map(doc => doc.data().time);
    
    const allSlots = ["10:00 AM", "11:00 AM", "12:00 PM", "01:00 PM", "03:00 PM", "04:00 PM", "05:00 PM"];
    
    return allSlots.map(slot => ({
        time: slot,
        isBooked: bookedSlots.includes(slot)
    }));
}