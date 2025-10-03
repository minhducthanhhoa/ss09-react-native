import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface CustomHeaderProps {
    title: string;
    rightButton?: React.ReactNode;
}

const CustomHeader: React.FC<CustomHeaderProps> = ({ title, rightButton }) => {
    return (
        <View style={styles.header}>
            <Text style={styles.title}>{title}</Text>
            {rightButton}
        </View>
    );
};

const styles = StyleSheet.create({
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 15,
        paddingTop: 40, 
        paddingBottom: 10,
        backgroundColor: '#fff',
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
    },
});

export default CustomHeader;