import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { RouteProp } from '@react-navigation/native';
import Ionicons from '@react-native-vector-icons/ionicons';
import { TouchableOpacity } from 'react-native';
import { IconName } from '../../types/icon';
import Dashboard from '../../screens/dashboard/Dashboard';
import ExpenseList from '../../screens/expense_list/ExpenseList';
import Analytics from '../../screens/analytics/Analytics';
import Settings from '../../screens/settings/Settings';
import { colors } from '../../theme/colors';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type TabParamList = {
    Dashboard: undefined;
    Analytics: undefined;
    Settings: undefined;
    ExpenseList: undefined;
};

const Tab = createBottomTabNavigator<TabParamList>();

const BottomTabNavigator = () => {
  const insets = useSafeAreaInsets();

  return (
    <Tab.Navigator
      screenOptions={({
        route,
      }: {
        route: RouteProp<TabParamList, keyof TabParamList>;
      }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: colors.primary['50'],
          height: insets.bottom + 60,
        },
        tabBarIcon: ({
          focused,
          color,
          size,
        }: {
          focused: boolean;
          color: string;
          size: number;
        }) => {
          let iconName: IconName;

          switch (route.name) {
            case 'Dashboard':
              iconName = focused ? 'home' : 'home-outline';
              break;
            case 'Analytics':
              iconName = focused ? 'analytics' : 'analytics-outline';
              break;
            case 'Settings':
              iconName = focused ? 'settings' : 'settings-outline';
              break;
            case 'ExpenseList':
              iconName = focused ? 'list' : 'list-outline';
              break;
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: colors.primary['900'],
        tabBarInactiveTintColor: colors.neutral['500'],
        tabBarButton: props => (
          <TouchableOpacity {...(props as any)} activeOpacity={1} />
        ),
      })}
    >
      <Tab.Screen name="Dashboard" component={Dashboard} />
      <Tab.Screen
        name="ExpenseList"
        component={ExpenseList}
        options={{ tabBarLabel: 'Expense List' }}
      />
      <Tab.Screen name="Analytics" component={Analytics} />
      <Tab.Screen name="Settings" component={Settings} />
    </Tab.Navigator>
  );
};

export default BottomTabNavigator;
