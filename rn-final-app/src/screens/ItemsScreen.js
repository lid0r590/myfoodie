import React, { useEffect, useState } from 'react';
import { View, FlatList, RefreshControl } from 'react-native';
import { ActivityIndicator, Button, Card, Text } from 'react-native-paper';
import api from '../services/api';

export default function ItemsScreen({ navigation }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchItems = async () => {
    try {
      const res = await api.get('/items');
      setItems(res.data || []);
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  if (loading) return <ActivityIndicator style={{ marginTop: 24 }} />;

  return (
    <View style={{ flex: 1, padding: 12 }}>
      <Button onPress={() => fetchItems()}>רענן</Button>
      <FlatList
        data={items}
        keyExtractor={(item, idx) => String(item.id || idx)}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); fetchItems(); }} />}
        renderItem={({ item }) => (
          <Card style={{ marginVertical: 8 }} onPress={() => navigation.navigate('ItemDetail', { item })}>
            <Card.Title title={item.title || 'ללא כותרת'} subtitle={item.subtitle || ''} />
            {item.description ? (
              <Card.Content>
                <Text numberOfLines={2}>{item.description}</Text>
              </Card.Content>
            ) : null}
          </Card>
        )}
      />
    </View>
  );
}