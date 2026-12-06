import React, { useState } from 'react';
import { Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native';

export default function ItemForm({
                                     initialName = '',
                                     initialPrice = '',
                                     buttonTitle = 'Save Item',
                                     onSubmit,
                                 }) {
    const [name, setName] = useState(initialName);
    const [price, setPrice] = useState(initialPrice);

    function handleSubmit() {
        const itemName = name.trim();
        const priceText = price.trim();

        if (itemName === '') {
            Alert.alert('Missing item name', 'Enter the name of your item.');
            return;
        }

        // Accept whole dollars or prices with one or two decimal places.
        const validPrice = /^\d+(\.\d{1,2})?$/.test(priceText);

        if (!validPrice) {
            Alert.alert('Invalid price', 'Enter a price like 5 or 5.50.');
            return;
        }

        onSubmit(itemName, Number(priceText));
    }

    return (
        <View style={styles.form}>
            <Text style={styles.label}>Item name</Text>
            <TextInput
                style={styles.input}
                placeholder="e.g. Chicken rice"
                value={name}
                onChangeText={setName}
            />

            <Text style={styles.label}>Price ($)</Text>
            <TextInput
                style={styles.input}
                placeholder="e.g. 5.50"
                keyboardType="decimal-pad"
                value={price}
                onChangeText={setPrice}
            />

            <Button
                title={buttonTitle}
                color="#196047"
                onPress={handleSubmit}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    form: {
        padding: 24,
    },
    label: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#19372B',
    },
    input: {
        backgroundColor: 'white',
        borderWidth: 1,
        borderColor: '#88988F',
        borderRadius: 8,
        padding: 12,
        marginTop: 6,
        marginBottom: 18,
        fontSize: 16,
        color: '#19372B',
    },
});