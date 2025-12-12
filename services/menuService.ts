import { db } from '../lib/firebase';
import { collection, getDocs, query, where, addDoc, updateDoc, deleteDoc, doc, orderBy, DocumentData } from 'firebase/firestore';
import { MenuItem } from '../components/types';

export const menuService = {
    async fetchMenuItems(restaurantId: string): Promise<MenuItem[]> {
        try {
            const menuRef = collection(db, 'menu_items');
            const q = query(
                menuRef,
                where('restaurant_id', '==', restaurantId)
                // orderBy('name') // Requires composite index, safe to remove for now or sort client-side
            );
            const snapshot = await getDocs(q);

            return snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            })) as unknown as MenuItem[];
        } catch (error) {
            console.error("Error fetching menu items:", error);
            // Fallback for when index is building or empty
            return [];
        }
    },

    async addMenuItem(item: Omit<MenuItem, 'id'>, restaurantId: string): Promise<MenuItem> {
        try {
            const newItem = {
                restaurant_id: restaurantId,
                name: item.name,
                category: item.category,
                price: item.price,
                stock: item.stock,
                orders_count: item.orders || 0,
                image: item.image || '',
                description: item.description || '',
                created_at: new Date().toISOString()
            };

            const docRef = await addDoc(collection(db, 'menu_items'), newItem);
            return { id: docRef.id, ...newItem } as unknown as MenuItem;
        } catch (error) {
            console.error("Error adding menu item:", error);
            throw error;
        }
    },

    async updateMenuItem(item: MenuItem) {
        if (!item.id) return;
        try {
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
            const { id, ...data } = item;

            // Map UI fields back to DB fields if needed, 
            // but since we keep them consistent generally, just pass data.
            // Be careful with 'orders' vs 'orders_count', Firestore is flexible but consistency helps.
            const updateData: any = { ...data };
            if (item.orders !== undefined) updateData.orders_count = item.orders;

            const itemRef = doc(db, 'menu_items', item.id.toString());
            await updateDoc(itemRef, updateData);
        } catch (error) {
            console.error("Error updating menu item:", error);
            throw error;
        }
    },

    async deleteMenuItem(id: string | number) {
        try {
            const itemRef = doc(db, 'menu_items', id.toString());
            await deleteDoc(itemRef);
        } catch (error) {
            console.error("Error deleting menu item:", error);
            throw error;
        }
    }
};
