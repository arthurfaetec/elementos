import Ionicons from '@react-native-vector-icons/ionicons';
import { Drawer } from 'expo-router/drawer';

export default function Layout() {
  return (
    <Drawer>
      <Drawer.Screen
        name="Os 4 elementos" // nome da tela
        options={{
          drawerLabel: 'Os 4 elementos', // nome 
          title: 'Os 4 elementos',
          drawerIcon: () => (<Ionicons name="earth" size={18} color="#000000"/>)
        }}
      />
      <Drawer.Screen
        name="agua" // nome da tela
        options={{
          drawerLabel: 'Água', // nome 
          title: 'Água',
          drawerIcon: () => (<Ionicons name="water" size={18} color="#3a98FF"/>)
        }}
      />
       <Drawer.Screen
        name="fogo"
         // This is the name of the page and must match the url from root
        options={{
          drawerLabel: 'Fogo',
          title: 'Fogo',
           drawerIcon: () => (<Ionicons name="flame-outline" size={18} color="#ff4800"/>)
        }}
        /> 
          <Drawer.Screen
                name="terra" 
                options={{
                  drawerLabel: 'Terra', 
                  title: 'Terra',
                  drawerIcon: () => (<Ionicons name="flag" size={18} color="#5f2d03"/>)
                }}
              />
                 <Drawer.Screen
                name="ar" 
                options={{
                  drawerLabel: 'Ar', 
                  title: 'Ar',
                  drawerIcon: () => (<Ionicons name="leaf" size={18} color="#028128"/>)
                }}
              />
    </Drawer>
  );
}
