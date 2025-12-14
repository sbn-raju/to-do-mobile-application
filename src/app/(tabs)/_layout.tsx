import { MaterialIcons } from '@expo/vector-icons';
import AntDesign from '@expo/vector-icons/AntDesign';
import { Tabs } from 'expo-router';


export default function TabLayout() {
  return (
    <Tabs screenOptions={{
      headerShown: false
    }}>
      <Tabs.Screen
        name="home"
        options={{
          title: 'Tasks',
          tabBarIcon: ({ color }) => <MaterialIcons name="task-alt" size={24} color="black" />,
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Github',
          tabBarIcon: ({ color }) => <AntDesign name="github" size={24} color="black" />,
        }}
      />
     
    </Tabs>
  );
}
