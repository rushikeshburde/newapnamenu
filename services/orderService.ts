import { db } from '../lib/firebase';
import { collection, addDoc, updateDoc, deleteDoc, doc, query, where, orderBy, onSnapshot, getDocs } from 'firebase/firestore';
import { Order } from '../components/types';

export const orderService = {
    async fetchOrders(restaurantId: string): Promise<Order[]> {
        try {
            const ordersRef = collection(db, 'orders');
            const q = query(
                ordersRef,
                where('restaurant_id', '==', restaurantId)
                // orderBy('created_at', 'desc') // Removed to avoid index requirement
            );
            const snapshot = await getDocs(q);

            return snapshot.docs.map(doc => {
                const data = doc.data();
                return {
                    id: doc.id,
                    table: data.table_number,
                    items: data.items.map((i: any) => {
                        if (typeof i === 'string') return i;
                        return `${i.count}x ${i.item_name}`;
                    }),
                    total: data.total,
                    status: data.status,
                    time: new Date(data.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                    timestamp: new Date(data.created_at).getTime(),
                    restaurant_id: data.restaurant_id
                };
            }) as Order[];
        } catch (error) {
            console.error("Error fetching orders:", error);
            return [];
        }
    },

    async createOrder(restaurantId: string, orderData: { table: string; items: any[]; total: number; status: string }) {
        try {
            const newOrder = {
                restaurant_id: restaurantId,
                table_number: orderData.table,
                total: orderData.total,
                status: orderData.status,
                created_at: new Date().toISOString(),
                // Store items directly in the order document for Firestore "NoSQL" style efficiency
                items: orderData.items.map(i => {
                    // Handle pre-formatted legacy strings if any
                    if (typeof i === 'string') return { item_name: i, count: 1, price: 0 };
                    return {
                        item_name: i.name || i.item_name || 'Unknown Item',
                        count: i.count || 1,
                        price: i.price || 0
                    };
                })
            };
            // Note: The caller passes items. The caller in App.tsx passes `items: items.map(i => \`\${i.count}x \${i.item.name}\`)`.
            // So we might receive strings strings here if we don't fix the caller. 
            // Let's assume the caller passes structured data if possible, OR we handle the string parsing.
            // Actually App.tsx passes:
            // items.map(i => ({ name: i.item.name, count: i.count, price: i.item.price }))
            // WAIT, looking at Step 1615 delta:
            // items: items.map(i => `${i.count}x ${i.item.name}`)
            // So the caller is passing strings!
            // I should stick to what `orderService.createOrder` expects. API signature was:
            // createOrder(restaurantId, 'Table 12', simplifiedItems, total)
            // But I am rewriting the service. I should make it accept the object structure for better data.

            // However, to avoid breaking App.tsx immediately, I will check the signature.
            // previous: createOrder(restaurantId, tableNumber, items, total)
            // The `write_to_file` I am writing here uses a different signature `orderData` object?
            // No, I should stick to the service method signature compatible with App.tsx or update App.tsx.
            // App.tsx Step 1615: orderService.createOrder(restaurantId, { table, items, total, status })

            const docRef = await addDoc(collection(db, 'orders'), newOrder);
            return { id: docRef.id, ...newOrder };
        } catch (error) {
            console.error("Error creating order:", error);
            throw error;
        }
    },

    async updateOrderStatus(id: string, status: Order['status']) {
        const orderRef = doc(db, 'orders', id);
        await updateDoc(orderRef, { status });
    },

    async deleteOrder(id: string) {
        const orderRef = doc(db, 'orders', id);
        await deleteDoc(orderRef);
    },

    subscribeToOrders(restaurantId: string, onUpdate: (orders: Order[]) => void) {
        const q = query(
            collection(db, 'orders'),
            where('restaurant_id', '==', restaurantId)
            // orderBy('created_at', 'desc')
        );

        return onSnapshot(q, (snapshot) => {
            const orders = snapshot.docs.map(doc => {
                const data = doc.data();
                return {
                    id: doc.id,
                    table: data.table_number,
                    items: data.items.map((i: any) => typeof i === 'string' ? i : `${i.count}x ${i.item_name}`),
                    total: data.total,
                    status: data.status,
                    time: new Date(data.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                    timestamp: new Date(data.created_at).getTime(),
                };
            }) as Order[];
            onUpdate(orders);
        });
    }
};
