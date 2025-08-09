import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { ListScreen } from '../features/pokemon/ui/screens/ListScreen';
import { RandomScreen } from '../features/pokemon/ui/screens/RandomScreen';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';

export type TabParamList = {
  List: undefined;
  Random: undefined;
};

const Tab = createBottomTabNavigator<TabParamList>();

export const Tabs = () => (
  <Tab.Navigator screenOptions={({ route }) => ({
    headerShown: false,
    tabBarIcon: ({ color, size }) => {
      if (route.name === 'List') {
        return <FontAwesome5 name={'list'} size={size} color={color} />;
      } else {
        return <FontAwesome5 name={'random'} size={size} color={color} />;
      }

    },
  })}
>
  <Tab.Screen name="List" component={ListScreen} options={{ title: 'Pokédex' }} />
    <Tab.Screen name="Random" component={RandomScreen} options={{ title: 'Random' }} />
  </Tab.Navigator>
);
