import { db } from '../lib/firebase';
import { collection, doc, getDocs, getDoc, updateDoc, addDoc, query, where } from 'firebase/firestore';
import { Customer } from '../components/types';

export const customerService = {
    async fetchCustomers(restaurantId: string): Promise<Customer[]> {
        try {
            const customersRef = collection(db, 'restaurants', restaurantId, 'customers');
            const snapshot = await getDocs(customersRef);

            return snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            } as Customer));
        } catch (error) {
            console.error("Error fetching customers:", error);
            throw error;
        }
    },

    async addCustomer(customer: Omit<Customer, 'id' | 'visits' | 'totalSpent' | 'lastVisit'>, restaurantId: string) {
        try {
            const customersRef = collection(db, 'restaurants', restaurantId, 'customers');
            const newCustomer = {
                name: customer.name,
                email: customer.email,
                phone: customer.phone,
                visits: 1,
                totalSpent: 0,
                lastVisit: new Date().toISOString()
            };

            const docRef = await addDoc(customersRef, newCustomer);
            return { id: docRef.id, ...newCustomer };
        } catch (error) {
            console.error("Error adding customer:", error);
            throw error;
        }
    }
};
