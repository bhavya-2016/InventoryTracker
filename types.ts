
export interface InventoryItem {
    id: string;
    name: string;
    quantity: number;
    category: string;
    dateAdded: string;
}

export interface Notification {
    message: string;
    type: 'success' | 'error';
}
