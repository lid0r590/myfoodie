import React, { useState } from 'react';
import { View } from 'react-native';
import { Button, Card, Text } from 'react-native-paper';
import api from '../services/api';

export default function ItemDetailScreen({ route, navigation }) {
  const { item } = route.params || {};
  const [working, setWorking] = useState(false);

  const onDelete = async () => {
    if (!item?.id) return;
    try {
      setWorking(true);
      await api.delete(`/items/${item.id}`);
      navigation.goBack();
    } catch (e) {
      alert('מחיקה נכשלה');
    } finally {
      setWorking(false);
    }
  };

  return (
    <View style={{ padding: 16 }}>
      <Card>
        <Card.Title title={item?.title || 'פריט'} />
        <Card.Content>
          <Text>{item?.description || 'אין תיאור'}</Text>
        </Card.Content>
      </Card>
      <Button mode="contained" style={{ marginTop: 16 }} loading={working} onPress={onDelete}>מחק</Button>
    </View>
  );
}