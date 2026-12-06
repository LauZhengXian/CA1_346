import React from 'react';
import ItemForm from './components/ItemForm';

export default function AddItem({ navigation, addItem }) {
    function saveItem(name, price) {
        addItem(name, price);
        navigation.goBack();
    }

    return <ItemForm onSubmit={saveItem} />;
}