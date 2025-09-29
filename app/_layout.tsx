import { DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Tabs } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { FontAwesome } from '@expo/vector-icons';
import { ProductProvider } from '@/contexts/ProductContext';
import { Toast } from 'react-native-toast-message/lib/src/Toast';
import '../global.css';

export default function RootLayout() {
  return (
    <ProductProvider>
      <ThemeProvider value={DefaultTheme}>
        <>
          <Tabs screenOptions={{
            tabBarActiveTintColor: '#3b82f6',
            tabBarInactiveTintColor: '#6b7280',
            tabBarLabelStyle: {
              fontSize: 12,
              fontWeight: '500',
              marginBottom: 4,
            },
            tabBarStyle: {
              height: 70,
              paddingTop: 8,
              paddingBottom: 8,
              borderTopWidth: 1,
              borderTopColor: '#f3f4f6',
              backgroundColor: '#ffffff',
              shadowColor: '#000',
              shadowOffset: { width: 0, height: -2 },
              shadowOpacity: 0.05,
              shadowRadius: 8,
              elevation: 8,
            },
            headerShown: false,
          }}>
            <Tabs.Screen
              name="index"
              options={{
                title: 'Products',
                tabBarIcon: ({ color }) => (
                  <FontAwesome name="list" size={20} color={color} />
                ),
              }}
            />
            <Tabs.Screen
              name="add"
              options={{
                title: 'Add Product',
                tabBarIcon: ({ color }) => (
                  <FontAwesome name="plus-circle" size={24} color={color} />
                ),
              }}
            />
          </Tabs>
          <Toast position='bottom' bottomOffset={20} />
          <StatusBar style="auto" />
        </>
      </ThemeProvider>
    </ProductProvider>
  );
}
