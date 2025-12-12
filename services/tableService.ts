import { db } from '../lib/firebase';
import { collection, doc, getDocs, getDoc, updateDoc, addDoc, query, where, orderBy } from 'firebase/firestore';

export interface DbTable {
    id: string;
    restaurant_id: string; // Changed to string
    number: number;
    status: 'available' | 'occupied';
    qr_code_url?: string;
    guests?: number;
    last_order_time?: string;
    current_order_id?: string;
}

// Alias for compatibility if needed, though DbTable is preferred
export type Table = DbTable;

export const tableService = {
    async fetchTables(restaurantId: string): Promise<DbTable[]> {
        try {
            // Firestore subcollection pattern: restaurants/{id}/tables
            const tablesRef = collection(db, 'restaurants', restaurantId, 'tables');
            const q = query(tablesRef, orderBy('number', 'asc'));
            const snapshot = await getDocs(q);

            return snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            } as DbTable));
        } catch (error) {
            console.error("Error fetching tables:", error);
            throw error;
        }
    },

    async createTable(restaurantId: string, number: number): Promise<DbTable> {
        try {
            const tablesRef = collection(db, 'restaurants', restaurantId, 'tables');
            const newTable = {
                restaurant_id: restaurantId,
                number,
                status: 'available' as const,
                qr_code_url: `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(JSON.stringify({ r: restaurantId, t: number }))}`
            };

            const docRef = await addDoc(tablesRef, newTable);
            return { id: docRef.id, ...newTable };
        } catch (error) {
            console.error("Error creating table:", error);
            throw error;
        }
    },

    async updateTableStatus(restaurantId: string, tableId: string, status: 'available' | 'occupied', guests?: number): Promise<void> {
        try {
            const tableRef = doc(db, 'restaurants', restaurantId, 'tables', tableId);
            const updates: any = { status };

            if (status === 'occupied' && guests) {
                updates.guests = guests;
                updates.last_order_time = new Date().toISOString();
            } else if (status === 'available') {
                updates.guests = null;
                updates.current_order_id = null;
            }

            await updateDoc(tableRef, updates);
        } catch (error) {
            console.error("Error updating table status:", error);
            throw error;
        }
    },

    async updateTableNumber(restaurantId: string, tableId: string, number: number): Promise<void> {
        try {
            const tableRef = doc(db, 'restaurants', restaurantId, 'tables', tableId);
            await updateDoc(tableRef, { number });
        } catch (error) {
            console.error("Error updating table number:", error);
            throw error;
        }
    }
};
