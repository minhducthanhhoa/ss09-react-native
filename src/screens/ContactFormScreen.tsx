import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Alert, StyleSheet, TouchableOpacity } from 'react-native';
import CustomHeader from '../components/CustomHeader';
import { Contact, ContactFormData } from '../types';

interface ContactFormScreenProps {
    contact: Contact | null; 
    onSave: (formData: ContactFormData) => void;
    onDelete: (id: string) => void;
    onCancel: () => void;
}

const ContactFormScreen: React.FC<ContactFormScreenProps> = ({ contact, onSave, onDelete, onCancel }) => {
    const isEditing = !!contact;
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [email, setEmail] = useState('');

    useEffect(() => {
        if (contact) {
            setName(contact.name || '');
            setPhone(contact.phone || '');
            setEmail(contact.email || '');
        } else {
            setName('');
            setPhone('');
            setEmail('');
        }
    }, [contact]);

    const handleSave = () => {
        if (!name || !phone) {
            Alert.alert("Lỗi", "Tên và Số điện thoại không được để trống.");
            return;
        }

        const formData: ContactFormData = {
            id: isEditing ? contact.id : undefined, 
            name,
            phone,
            email: email || '',
        };
        onSave(formData);
    };

    const handleDeleteConfirm = () => {
        if (!contact) return;
        
        Alert.alert(
            "Xác nhận Xóa",
            `Bạn có chắc chắn muốn xóa "${contact.name}"?`,
            [
                { text: "HỦY", style: "cancel" },
                { 
                    text: "XÓA", 
                    style: "destructive", 
                    onPress: () => {
                        onDelete(contact.id);
                        Alert.alert("Đã xóa", "Thông tin liên hệ đã được xóa.");
                        onCancel(); 
                    }
                },
            ],
            { cancelable: false }
        );
    };
    
    const renderCloseButton = () => (
        <TouchableOpacity onPress={onCancel} style={styles.closeButton}>
            <Text style={styles.closeButtonText}>ĐÓNG</Text>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <CustomHeader 
                title={isEditing ? 'Sửa Liên hệ' : 'Thêm Liên hệ mới'} 
                rightButton={renderCloseButton()} 
            />
            
            <View style={styles.formContent}>
                <TextInput
                    style={styles.input}
                    placeholder="Tên"
                    value={name}
                    onChangeText={setName}
                />
                <TextInput
                    style={styles.input}
                    placeholder="Số điện thoại"
                    value={phone}
                    onChangeText={setPhone}
                    keyboardType="phone-pad"
                />
                <TextInput
                    style={styles.input}
                    placeholder="Email (không bắt buộc)"
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                />

                <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
                    <Text style={styles.buttonText}>LƯU</Text>
                </TouchableOpacity>

                {isEditing && ( 
                    <TouchableOpacity style={styles.deleteButton} onPress={handleDeleteConfirm}>
                        <Text style={styles.buttonText}>XÓA LIÊN HỆ</Text>
                    </TouchableOpacity>
                )}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f8f8f8' },
    formContent: {
        padding: 20,
    },
    input: {
        height: 50,
        borderColor: '#ccc',
        borderWidth: 1,
        borderRadius: 4,
        paddingHorizontal: 15,
        marginBottom: 15,
        backgroundColor: 'white',
        fontSize: 16,
    },
    saveButton: {
        backgroundColor: '#007AFF',
        padding: 15,
        borderRadius: 4,
        alignItems: 'center',
        marginBottom: 10,
    },
    deleteButton: {
        backgroundColor: '#FF3B30', 
        padding: 15,
        borderRadius: 4,
        alignItems: 'center',
    },
    buttonText: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
    },
    closeButton: {
        backgroundColor: '#007AFF',
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 4,
    },
    closeButtonText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 14,
    },
});

export default ContactFormScreen;