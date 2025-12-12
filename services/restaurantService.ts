import { db, auth } from '../lib/firebase';
import { collection, doc, getDocs, getDoc, updateDoc, addDoc, query, where, limit } from 'firebase/firestore';

export interface Restaurant {
    id: string;
    name: string;
    address?: string;
    phone?: string;
    email?: string;
    email_verified?: boolean;
    phone_verified?: boolean;
    opening_time?: string;
    closing_time?: string;
    owner_id: string;
}

export const restaurantService = {
    async getRestaurant(userId?: string): Promise<Restaurant | null> {
        try {
            const uid = userId || auth.currentUser?.uid;
            if (!uid) return null;

            const restaurantsRef = collection(db, 'restaurants');
            const q = query(restaurantsRef, where('owner_id', '==', uid), limit(1));
            const snapshot = await getDocs(q);

            if (snapshot.empty) return null;

            const doc = snapshot.docs[0];
            return { id: doc.id, ...doc.data() } as Restaurant;
        } catch (error) {
            console.error('Error fetching restaurant:', error);
            return null;
        }
    },

    async createRestaurant(name: string, userId?: string): Promise<Restaurant> {
        try {
            const uid = userId || auth.currentUser?.uid;
            if (!uid) throw new Error('No user logged in');

            const newRestaurant = {
                name,
                owner_id: uid,
                created_at: new Date().toISOString()
            };

            const docRef = await addDoc(collection(db, 'restaurants'), newRestaurant);
            return { id: docRef.id, ...newRestaurant } as Restaurant;
        } catch (error) {
            console.error('Error creating restaurant:', error);
            throw error;
        }
    },

    async updateSettings(id: string, settings: Partial<Restaurant>): Promise<Restaurant> {
        try {
            const restaurantRef = doc(db, 'restaurants', id);
            await updateDoc(restaurantRef, settings);

            // Return updated data (merge with existing or fetch fresh? updating local state is usually enough, but let's fetch strictly if needed or just return merged)
            // Ideally we return the merged object.
            const updatedSnap = await getDoc(restaurantRef);
            return { id: updatedSnap.id, ...updatedSnap.data() } as Restaurant;
        } catch (error) {
            console.error('Error updating settings:', error);
            throw error;
        }
    }
};
