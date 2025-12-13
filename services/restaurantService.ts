import { db, auth } from '../lib/firebase';
import { collection, doc, getDocs, getDoc, updateDoc, setDoc, query, where, limit, addDoc } from 'firebase/firestore';

export interface Restaurant {
    id: string; // This will start as the businessUsername
    name: string; // Business Name
    businessUsername: string; // PK
    firstName: string;
    lastName: string;
    address: string;
    phone: string;
    email?: string;
    registrationStatus: 'registered' | 'non-registered';
    socialMediaLinks: {
        instagram?: string;
        facebook?: string;
        twitter?: string;
        website?: string;
        [key: string]: string | undefined;
    };
    email_verified?: boolean;
    phone_verified?: boolean;
    opening_time?: string;
    closing_time?: string;
    owner_id: string;
    created_at?: string;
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

    async checkBusinessNameUnique(name: string): Promise<boolean> {
        const restaurantsRef = collection(db, 'restaurants');
        const q = query(restaurantsRef, where('name', '==', name), limit(1));
        const snapshot = await getDocs(q);
        return snapshot.empty;
    },

    async checkBusinessUsernameUnique(username: string): Promise<boolean> {
        const docRef = doc(db, 'restaurants', username);
        const docSnap = await getDoc(docRef);
        return !docSnap.exists();
    },

    async createRestaurant(data: Omit<Restaurant, 'id' | 'owner_id'>, userId?: string): Promise<Restaurant> {
        try {
            const uid = userId || auth.currentUser?.uid;
            if (!uid) throw new Error('No user logged in');

            const newRestaurant = {
                ...data,
                owner_id: uid,
                created_at: new Date().toISOString()
            };

            // Use businessUsername as the Document ID (Primary Key)
            await setDoc(doc(db, 'restaurants', data.businessUsername), newRestaurant);

            return { id: data.businessUsername, ...newRestaurant } as Restaurant;
        } catch (error) {
            console.error('Error creating restaurant:', error);
            throw error;
        }
    },

    async updateSettings(id: string, settings: Partial<Restaurant>): Promise<Restaurant> {
        try {
            const restaurantRef = doc(db, 'restaurants', id);
            await updateDoc(restaurantRef, settings);

            const updatedSnap = await getDoc(restaurantRef);
            return { id: updatedSnap.id, ...updatedSnap.data() } as Restaurant;
        } catch (error) {
            console.error('Error updating settings:', error);
            throw error;
        }
    }
};
