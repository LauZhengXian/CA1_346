import React from 'react';
import { Alert, Button, View } from 'react-native';
import ItemForm from './components/ItemForm';

export default function EditItem({ navigation, route, updateItem, deleteItem }) {
    const { id, name, price } = route.params;

    function saveChanges(newName, newPrice) {
        updateItem(id, newName, newPrice);
        navigation.goBack();
    }

    function confirmDelete() {
        Alert.alert(
            'Delete item?',
            'Remove ' + name + ' from your spending list?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: () => {
                        deleteItem(id);
                        navigation.goBack();
                    },
                },
            ]
        );
    }

    return (
        <View>
            <ItemForm
                initialName={name}
                initialPrice={price.toFixed(2)}
                buttonTitle="Save Changes"
                onSubmit={saveChanges}
            />

            <View style={{ paddingHorizontal: 24 }}>
                <Button
                    title="Delete Item"
                    color="#B42318"
                    onPress={confirmDelete}
                />
            </View>
        </View>
    );
}