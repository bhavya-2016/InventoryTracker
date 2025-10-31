
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import type { InventoryItem, Notification } from './types';
import { initialItems } from './data/mockData';
import ItemList from './components/ItemList';
import Navbar from './components/Navbar';
import AddItemModal from './components/AddItemModal';
import EditItemModal from './components/EditItemModal';
import NotificationToast from './components/NotificationToast';

const App: React.FC = () => {
    const [items, setItems] = useState<InventoryItem[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [searchTerm, setSearchTerm] = useState<string>('');
    const [categoryFilter, setCategoryFilter] = useState<string>('All');
    const [isAddModalOpen, setIsAddModalOpen] = useState<boolean>(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState<boolean>(false);
    const [currentItemToEdit, setCurrentItemToEdit] = useState<InventoryItem | null>(null);
    const [notification, setNotification] = useState<Notification | null>(null);

    // Simulate API call to fetch initial data
    useEffect(() => {
        setLoading(true);
        setTimeout(() => {
            setItems(initialItems);
            setLoading(false);
        }, 1000);
    }, []);

    const showNotification = useCallback((message: string, type: 'success' | 'error') => {
        setNotification({ message, type });
        setTimeout(() => {
            setNotification(null);
        }, 3000);
    }, []);

    const handleAddItem = useCallback((item: Omit<InventoryItem, 'id' | 'dateAdded'>) => {
        return new Promise<void>((resolve) => {
            setTimeout(() => {
                setItems(prevItems => [
                    ...prevItems,
                    {
                        ...item,
                        id: Date.now().toString(),
                        dateAdded: new Date().toISOString().split('T')[0],
                    },
                ]);
                setIsAddModalOpen(false);
                showNotification('Item added successfully!', 'success');
                resolve();
            }, 500);
        });
    }, [showNotification]);

    const handleUpdateItem = useCallback((updatedItem: InventoryItem) => {
         return new Promise<void>((resolve) => {
            setTimeout(() => {
                setItems(prevItems =>
                    prevItems.map(item => (item.id === updatedItem.id ? updatedItem : item))
                );
                setIsEditModalOpen(false);
                setCurrentItemToEdit(null);
                showNotification('Item updated successfully!', 'success');
                resolve();
            }, 500);
        });
    }, [showNotification]);

    const handleDeleteItem = useCallback((id: string) => {
        if (window.confirm('Are you sure you want to delete this item?')) {
            setTimeout(() => {
                setItems(prevItems => prevItems.filter(item => item.id !== id));
                showNotification('Item deleted successfully!', 'success');
            }, 500);
        }
    }, [showNotification]);
    
    const openEditModal = useCallback((item: InventoryItem) => {
        setCurrentItemToEdit(item);
        setIsEditModalOpen(true);
    }, []);

    const filteredItems = useMemo(() => {
        return items.filter(item => {
            const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesCategory = categoryFilter === 'All' || item.category === categoryFilter;
            return matchesSearch && matchesCategory;
        });
    }, [items, searchTerm, categoryFilter]);

    const categories = useMemo(() => ['All', ...new Set(items.map(item => item.category))], [items]);

    return (
        <div className="min-h-screen bg-gray-100 font-sans">
            <Navbar
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                categoryFilter={categoryFilter}
                setCategoryFilter={setCategoryFilter}
                categories={categories}
                onAddItemClick={() => setIsAddModalOpen(true)}
            />
            <main className="p-4 sm:p-6 lg:p-8">
                {loading ? (
                    <div className="text-center py-10">
                        <p className="text-lg text-gray-500">Loading inventory...</p>
                    </div>
                ) : (
                    <ItemList
                        items={filteredItems}
                        onEdit={openEditModal}
                        onDelete={handleDeleteItem}
                    />
                )}
            </main>
            {isAddModalOpen && (
                <AddItemModal
                    onClose={() => setIsAddModalOpen(false)}
                    onAddItem={handleAddItem}
                    categories={categories.filter(c => c !== 'All')}
                />
            )}
            {isEditModalOpen && currentItemToEdit && (
                <EditItemModal
                    item={currentItemToEdit}
                    onClose={() => setIsEditModalOpen(false)}
                    onUpdateItem={handleUpdateItem}
                    categories={categories.filter(c => c !== 'All')}
                />
            )}
            {notification && <NotificationToast notification={notification} />}
        </div>
    );
};

export default App;
