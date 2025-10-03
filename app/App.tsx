import React, { useState, useEffect } from 'react';
import { StyleSheet } from 'react-native';
import ContactListScreen from '@/src/screens/ContactListScreen'; 
import ContactFormScreen from '@/src/screens/ContactFormScreen'; 
import { loadContacts, saveContacts } from '@/src/utils/AsyncStorageManager';
import { generateId } from '@/src/utils/uuidGenerator';
import { Contact, ContactFormData, ViewType } from '@/src/types';
import { SafeAreaView } from 'react-native-safe-area-context';

const App: React.FC = () => {
    const [contacts, setContacts] = useState<Contact[]>([]);
    const [currentView, setCurrentView] = useState<ViewType>(ViewType.LIST);
    const [editingContact, setEditingContact] = useState<Contact | null>(null);

    useEffect(() => {
        loadContacts().then(setContacts);
    }, []);

    useEffect(() => {
        if (contacts.length > 0 || contacts.length === 0) {
             saveContacts(contacts);
        }
    }, [contacts]);
    
    const handleSaveContact = (formData: ContactFormData) => {
        if (formData.id) {
            // Sửa liên hệ
            setContacts(prevContacts => prevContacts.map(c => 
                c.id === formData.id ? { ...c, ...formData } as Contact : c
            ));
        } else {
            const newContact: Contact = { ...formData, id: generateId() };
            setContacts(prevContacts => [...prevContacts, newContact]);
        }
        handleCloseForm();
    };

    const handleDeleteContact = (id: string) => {
        setContacts(prevContacts => prevContacts.filter(c => c.id !== id));
    };

    const handleOpenAddForm = () => {
        setEditingContact(null);
        setCurrentView(ViewType.FORM);
    };

    const handleOpenEditForm = (contact: Contact) => {
        setEditingContact(contact);
        setCurrentView(ViewType.FORM);
    };

    const handleCloseForm = () => {
        setCurrentView(ViewType.LIST);
        setEditingContact(null);
    };
    
    const renderCurrentView = () => {
        if (currentView === ViewType.FORM) {
            return (
                <ContactFormScreen
                    contact={editingContact}
                    onSave={handleSaveContact}
                    onDelete={handleDeleteContact}
                    onCancel={handleCloseForm}
                />
            );
        }
        
        return (
            <ContactListScreen 
                contacts={contacts} 
                onAdd={handleOpenAddForm} 
                onEdit={handleOpenEditForm}
            />
        );
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            {renderCurrentView()}
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#fff',
    },
});

export default App;