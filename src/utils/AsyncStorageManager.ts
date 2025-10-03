import AsyncStorage from '@react-native-async-storage/async-storage';
import { Contact } from '../types';

const STORAGE_KEY = '@ContactData';

export const loadContacts = async (): Promise<Contact[]> => {
    try {
        const storedContacts = await AsyncStorage.getItem(STORAGE_KEY);
        return storedContacts ? JSON.parse(storedContacts) as Contact[] : [];
    } catch (e) {
        console.error("Failed to load contacts:", e);
        return [];
    }
};

export const saveContacts = async (contacts: Contact[]): Promise<void> => {
    try {
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(contacts));
    } catch (e) {
        console.error("Failed to save contacts:", e);
    }
};