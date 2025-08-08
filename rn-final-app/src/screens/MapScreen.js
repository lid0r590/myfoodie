import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import * as Location from 'expo-location';
import { ActivityIndicator, Card, Text } from 'react-native-paper';

export default function MapScreen() {
  const [location, setLocation] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setErrorMsg('לא ניתנה הרשאה למיקום');
        return;
      }

      let loc = await Location.getCurrentPositionAsync({});
      setLocation(loc);
    })();
  }, []);

  if (!location && !errorMsg) return <ActivityIndicator style={{ marginTop: 24 }} />;

  if (errorMsg) return <Text style={{ margin: 16 }}>{errorMsg}</Text>;

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Card>
        <Card.Title title="מפה (פשטות)" subtitle="תצוגת מיקום בלבד בסביבה מוגבלת" />
        <Card.Content>
          <Text>קו רוחב: {location.coords.latitude.toFixed(6)}</Text>
          <Text>קו אורך: {location.coords.longitude.toFixed(6)}</Text>
          <Text>דיוק: {location.coords.accuracy} מטר</Text>
        </Card.Content>
      </Card>
    </View>
  );
}