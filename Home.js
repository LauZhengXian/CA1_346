import React from 'react';
import { Alert, Button, FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Home({ navigation, items }) {
    // Add the prices in cents, then convert the total back to dollars.
    function calculateTotal() {
        let totalCents = 0;

        for (const item of items) {
            totalCents += Math.round(item.price * 100);
        }

        return totalCents / 100;
    }

    // Run this when the user taps Show Summary.
    function showSummary() {
        const total = calculateTotal();

        Alert.alert(
            'Spending Summary',
            'Number of purchases: ' + items.length +
            '\nTotal spent: $' + total.toFixed(2)
        );
    }

    // FlatList uses this function to display one purchase.
    function renderItem({ item }) {
        return (
            <View style={styles.itemRow}>
                <View style={styles.itemDetails}>
                    <Text style={styles.itemName}>{item.name}</Text>
                    <Text style={styles.itemPrice}>${item.price.toFixed(2)}</Text>
                </View>

                <Button
                    title="Edit"
                    color="#196047"
                    onPress={() =>
                        navigation.navigate('EditItem', {
                            id: item.id,
                            name: item.name,
                            price: item.price,
                        })
                    }
                />
            </View>
        );
    }

    return (
        <SafeAreaView style={styles.screen}>
            <Text style={styles.title}>Spending Tracker</Text>

            <View style={styles.totalCard}>
                <Text style={styles.totalLabel}>Total spent</Text>
                <Text style={styles.totalAmount}>
                    ${calculateTotal().toFixed(2)}
                </Text>
            </View>

            <Button
                title="Show Summary"
                color="#196047"
                onPress={showSummary}
            />

            <View style={styles.listHeader}>
                <Text style={styles.sectionTitle}>Purchases ({items.length})</Text>
                <Button
                    title="Add Item"
                    color="#196047"
                    onPress={() => navigation.navigate('AddItem')}
                />
            </View>

            <FlatList
                data={items}
                keyExtractor={item => String(item.id)}
                renderItem={renderItem}
                ListEmptyComponent={
                    <Text style={styles.emptyText}>
                        Tap Add Item to record your first purchase.
                    </Text>
                }
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: '#F5F7F4',
        paddingHorizontal: 20,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#19372B',
        marginTop: 16,
        marginBottom: 20,
    },
    totalCard: {
        backgroundColor: '#196047',
        borderRadius: 16,
        padding: 22,
        marginBottom: 12,
    },
    totalLabel: {
        fontSize: 16,
        color: '#E2F2E8',
    },
    totalAmount: {
        fontSize: 38,
        fontWeight: 'bold',
        color: 'white',
        marginTop: 4,
    },
    listHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: 26,
        marginBottom: 12,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#19372B',
    },
    itemRow: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'white',
        borderWidth: 1,
        borderColor: '#DCE5DE',
        borderRadius: 12,
        padding: 14,
        marginBottom: 10,
    },
    itemDetails: {
        flex: 1,
        marginRight: 12,
    },
    itemName: {
        fontSize: 17,
        fontWeight: 'bold',
        color: '#19372B',
    },
    itemPrice: {
        fontSize: 15,
        color: '#46594F',
        marginTop: 4,
    },
    emptyText: {
        fontSize: 16,
        color: '#46594F',
        paddingVertical: 20,
    },
});