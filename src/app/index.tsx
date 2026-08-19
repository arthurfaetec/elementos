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
      <Text>Os 4 elementos</Text>

      <Ionicons
        name="earth"
        size={100}
        color="#000205"
      />
    </View>
  );
}
