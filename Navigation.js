import React, { useEffect, useState } from 'react';
import { Alert, Text } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Home from './Home';
import AddItem from './AddItem';
import EditItem from './EditItem';

const Stack = createNativeStackNavigator();
const STORAGE_KEY = 'spendingItems';

export default function Navigation() {
    const [items, setItems] = useState([]);
    const [storageStatus, setStorageStatus] = useState('loading');

    // Load the saved purchases when the app opens.
    useEffect(() => {
        async function loadItems() {
            try {
                const savedItems = await AsyncStorage.getItem(STORAGE_KEY);

                if (savedItems !== null) {
                    setItems(JSON.parse(savedItems));
                }

                setStorageStatus('ready');
            } catch {
                setStorageStatus('error');
            }
        }

        loadItems();
    }, []);

    // Wait for loading to finish before saving changes.
    useEffect(() => {
        if (storageStatus === 'ready') {
            AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(items))
                .catch(() => {
                    Alert.alert('Save failed', 'Your latest changes could not be saved.');
                });
        }
    }, [items, storageStatus]);

    function addItem(name, price) {
        setItems(currentItems => {
            const lastItem = currentItems[currentItems.length - 1];
            const id = lastItem ? lastItem.id + 1 : 1;

            return [...currentItems, { id, name, price }];
        });
    }

    function updateItem(id, name, price) {
        setItems(currentItems =>
            currentItems.map(item => {
                if (item.id === id) {
                    return { ...item, name, price };
                }

                return item;
            })
        );
    }

    function deleteItem(id) {
        setItems(currentItems =>
            currentItems.filter(item => item.id !== id)
        );
    }

    if (storageStatus === 'loading') {
        return <Text style={{ padding: 24 }}>Loading purchases...</Text>;
    }

    if (storageStatus === 'error') {
        return (
            <Text style={{ padding: 24 }}>
                Could not load purchases. Reopen the app to retry.
            </Text>
        );
    }

    return (
        <NavigationContainer>
            <Stack.Navigator initialRouteName="Home">
                <Stack.Screen name="Home" options={{ headerShown: false }}>
                    {({ navigation }) => (
                        <Home navigation={navigation} items={items} />
                    )}
                </Stack.Screen>

                <Stack.Screen name="AddItem" options={{ title: 'Add Item' }}>
                    {({ navigation }) => (
                        <AddItem navigation={navigation} addItem={addItem} />
                    )}
                </Stack.Screen>

                <Stack.Screen name="EditItem" options={{ title: 'Edit Item' }}>
                    {({ navigation, route }) => (
                        <EditItem
                            navigation={navigation}
                            route={route}
                            updateItem={updateItem}
                            deleteItem={deleteItem}
                        />
                    )}
                </Stack.Screen>
            </Stack.Navigator>
        </NavigationContainer>
    );
}