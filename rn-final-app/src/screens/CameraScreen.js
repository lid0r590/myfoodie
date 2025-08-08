import React, { useEffect, useRef, useState } from 'react';
import { Image, View } from 'react-native';
import { Button, Text } from 'react-native-paper';
import { Camera, CameraType } from 'expo-camera';

export default function CameraScreen() {
  const [hasPermission, setHasPermission] = useState(null);
  const [photoUri, setPhotoUri] = useState(null);
  const [type, setType] = useState(CameraType.back);
  const cameraRef = useRef(null);

  useEffect(() => {
    (async () => {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setHasPermission(status === 'granted');
    })();
  }, []);

  const takePhoto = async () => {
    if (cameraRef.current) {
      const photo = await cameraRef.current.takePictureAsync();
      setPhotoUri(photo.uri);
    }
  };

  if (hasPermission === null) return <Text style={{ margin: 16 }}>מבקש הרשאות...</Text>;
  if (hasPermission === false) return <Text style={{ margin: 16 }}>אין הרשאה למצלמה</Text>;

  return (
    <View style={{ flex: 1 }}>
      {!photoUri ? (
        <Camera ref={cameraRef} style={{ flex: 1 }} type={type}>
        </Camera>
      ) : (
        <Image source={{ uri: photoUri }} style={{ flex: 1 }} />
      )}
      <View style={{ padding: 12, flexDirection: 'row', justifyContent: 'space-around' }}>
        <Button mode="contained" onPress={takePhoto}>צלם</Button>
        <Button mode="outlined" onPress={() => setType(type === CameraType.back ? CameraType.front : CameraType.back)}>החלף מצלמה</Button>
        <Button onPress={() => setPhotoUri(null)}>נקה</Button>
      </View>
    </View>
  );
}