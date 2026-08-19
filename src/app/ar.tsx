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
      <Text>Ar</Text>

      <Ionicons
        name="leaf"
        size={100}
           color="#039b42"
      />
    </View>
  );
}
