import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Contact } from '../types';

interface ContactListItemProps {
    contact: Contact;
    onPress: (contact: Contact) => void;
}

const ContactListItem: React.FC<ContactListItemProps> = ({ contact, onPress }) => {
    return (
        <TouchableOpacity style={styles.listItem} onPress={() => onPress(contact)}>
            <View>
                <Text style={styles.itemName}>{contact.name}</Text>
                <Text style={styles.itemPhone}>{contact.phone}</Text>
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    listItem: {
        padding: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
        backgroundColor: '#fff',
    },
    itemName: {
        fontSize: 16,
        fontWeight: 'bold',
    },
    itemPhone: {
        fontSize: 14,
        color: '#666',
        marginTop: 2,
    },
});

export default ContactListItem;