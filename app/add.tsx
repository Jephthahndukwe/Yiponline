import { SafeAreaView } from 'react-native';
import { ProductForm } from '@/components/ProductForm';

export default function AddProductScreen() {
  return (
    <SafeAreaView className="flex-1 bg-gray-50 py-10">
      <ProductForm />
    </SafeAreaView>
  );
}
