import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs } from 'expo-router';
import React from 'react';
import { Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { HapticTab } from '@/src/components/navigation/HapticTab';
import { colors } from '@/src/styles/commonStyles';

type IconName = keyof typeof Ionicons.glyphMap;

const tabBarIcon = (outline: IconName, filled: IconName) => {
  function TabBarIcon({ color, focused }: { color: string; focused: boolean }) {
    return <Ionicons color={color} name={focused ? filled : outline} size={23} />;
  }

  return TabBarIcon;
};

export default function TabLayout() {
  const insets = useSafeAreaInsets();
  const tabBarHeight = 60 + insets.bottom;

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.mintStrong,
        tabBarInactiveTintColor: colors.softText,
        tabBarButton: HapticTab,
        tabBarHideOnKeyboard: true,
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '800',
        },
        tabBarItemStyle: {
          paddingTop: 6,
        },
        tabBarStyle: {
          height: tabBarHeight,
          paddingTop: 4,
          paddingBottom: Math.max(insets.bottom, 8),
          borderTopWidth: 1,
          borderTopColor: colors.border,
          backgroundColor: colors.surface,
          elevation: 14,
          shadowColor: '#15231B',
          shadowOffset: { width: 0, height: -4 },
          shadowOpacity: 0.08,
          shadowRadius: 14,
          ...(Platform.OS === 'web' ? { boxShadow: '0px -8px 20px rgba(21, 35, 27, 0.08)' } : null),
        },
        sceneStyle: {
          backgroundColor: colors.background,
        },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Басты',
          tabBarIcon: tabBarIcon('home-outline', 'home'),
        }}
      />
      <Tabs.Screen
        name="plastic"
        options={{
          title: 'Пластик',
          tabBarIcon: tabBarIcon('warning-outline', 'warning'),
        }}
      />
      <Tabs.Screen
        name="calculator"
        options={{
          title: 'Есеп',
          tabBarIcon: tabBarIcon('stats-chart-outline', 'stats-chart'),
        }}
      />
      <Tabs.Screen
        name="recipes"
        options={{
          title: 'Рецепттер',
          tabBarIcon: tabBarIcon('restaurant-outline', 'restaurant'),
        }}
      />
      <Tabs.Screen
        name="quiz"
        options={{
          title: 'Сынақ',
          tabBarIcon: tabBarIcon('school-outline', 'school'),
        }}
      />
    </Tabs>
  );
}
