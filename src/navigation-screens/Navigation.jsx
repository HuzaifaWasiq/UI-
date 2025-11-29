import { View, Text } from 'react-native'
import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Home from './screens/Home';
import Offers from './screens/Offers';
import Scanner from './screens/Scanner';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';

const homeName = "Home";
const offersName = "Offers";
const scannerName = "Scanner";
const Tab = createBottomTabNavigator();
const Navigation = () => {
  return (
    
        <Tab.Navigator initialRouteName={homeName} screenOptions={({route})=>({
            tabBarIcon: ({focused, color, size})=>{
                let iconName;
                let rn = route.name;
                if(rn === homeName){
                    iconName = focused ? 'home' : 'home';
                } else if(rn === offersName){  
                    iconName = focused ? 'percentage' : 'percentage';
                } else if(rn === scannerName){
                    iconName = focused ? 'scan' : 'scan';
                }
                
                return <FontAwesome5 name={iconName} size={size} color={color} />;
        },
 } )} >
    <Tab.Screen name={homeName} component={Home} />
    <Tab.Screen name={offersName} component={Offers} />
    <Tab.Screen name={scannerName} component={Scanner} />
        </Tab.Navigator>

  )
}

export default Navigation