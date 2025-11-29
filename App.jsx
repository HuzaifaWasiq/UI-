import { View, Text } from 'react-native'
import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import Singup from './src/navigation-screens/Singup'
import Home from './src/navigation-screens/screens/Home'
import Navigation from './src/navigation-screens/Navigation'
import Otp from './src/navigation-screens/Otp'
import { GestureHandlerRootView } from 'react-native-gesture-handler';


const Stack = createNativeStackNavigator();
const App = () => {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
    <NavigationContainer >
      <Stack.Navigator screenOptions={{headerShown:false}}>
        <Stack.Screen name="Singup" component={Singup} />
        <Stack.Screen name="Otp" component={Otp} />

        {/* <Stack.Screen name="Home" component={Home} /> */}
       <Stack.Screen
          name="Navigation"
          component={Navigation}
          options={{ headerShown: false }}
        />
      
      </Stack.Navigator>
      
        </NavigationContainer>
        </GestureHandlerRootView>
  )
}

export default App