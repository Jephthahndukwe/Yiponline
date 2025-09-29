import { SafeAreaView } from 'react-native';
import { ProductList } from '@/components/ProductList';

export default function HomeScreen() {
  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ProductList />
    </SafeAreaView>
  );
}