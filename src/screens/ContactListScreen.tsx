import React from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import ContactListItem from '../components/ContactListItem';
import CustomHeader from '../components/CustomHeader';
import { Contact } from '../types';

interface ContactListScreenProps {
    contacts: Contact[];
    onAdd: () => void;
    onEdit: (contact: Contact) => void;
}

const ContactListScreen: React.FC<ContactListScreenProps> = ({ contacts, onAdd, onEdit }) => {
    
    const renderAddButton = () => (
        <TouchableOpacity onPress={onAdd} style={styles.addButton}>
            <Text style={styles.addButtonText}>THÊM MỚI</Text>
        </TouchableOpacity>
    );

    const renderItem = ({ item }: { item: Contact }) => (
        <ContactListItem 
            contact={item} 
            onPress={onEdit}
        />
    );

    return (
        <View style={styles.container}>
            <CustomHeader 
                title="Danh bạ" 
                rightButton={renderAddButton()} 
            />
            
            {contacts.length === 0 ? (
                <Text style={styles.emptyText}>Danh bạ của bạn trống.</Text>
            ) : (
                <FlatList
                    data={contacts}
                    renderItem={renderItem}
                    keyExtractor={(item) => item.id}
                />
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff' },
    emptyText: {
        textAlign: 'center',
        marginTop: 50,
        color: '#aaa',
        fontSize: 16,
    },
    addButton: {
        backgroundColor: '#007AFF',
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 4,
    },
    addButtonText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 14,
    },
});

export default ContactListScreen;