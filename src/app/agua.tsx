import { Ionicons } from '@react-native-vector-icons/ionicons';
import { StyleSheet, Text, View } from 'react-native';

const style = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default function Comp() {
  return (
    <View style={style.container}>
      <Text>Água</Text>

      <Ionicons
        name="water"
        size={100}
        color="#3a98FF"
      />
    </View>
  );
}
