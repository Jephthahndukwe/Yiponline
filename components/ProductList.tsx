import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    Image,
    TouchableOpacity,
    ScrollView,
    Dimensions,
    Modal,
    Pressable
} from 'react-native';
import { useProducts } from '@/contexts/ProductContext';
import { Toast } from 'react-native-toast-message/lib/src/Toast';
import { ProductDetail } from './ProductDetail';

const { width } = Dimensions.get('window');
const cardWidth = (width - 48) / 2;

export const ProductList = () => {
    const { products, removeProduct, maxProducts } = useProducts();
    const [deleteModalVisible, setDeleteModalVisible] = useState(false);
    const [detailModalVisible, setDetailModalVisible] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState<{ id: string, name: string } | null>(null);
    const [viewingProduct, setViewingProduct] = useState<any>(null);

    const formatPrice = (priceString: string) => {
        const number = parseFloat(priceString.replace(/[^0-9.-]+/g, ""));
        return '₦' + number.toLocaleString('en-US', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    };

    const handleRemoveClick = (id: string, name: string, event: any) => {
        event.stopPropagation();
        setSelectedProduct({ id, name });
        setDeleteModalVisible(true);
    };

    const handleProductPress = (product: any) => {
        setViewingProduct(product);
        setDetailModalVisible(true);
    };

    const confirmRemove = () => {
        if (selectedProduct) {
            removeProduct(selectedProduct.id);
            setDeleteModalVisible(false);
            setSelectedProduct(null);
            Toast.show({
                type: 'success',
                text1: 'Success',
                text2: 'Product removed successfully!',
                position: 'bottom',
                bottomOffset: 80,
            });
        }
    };

    if (products.length === 0) {
        return (
            <View className="flex-1 items-center justify-center p-8 bg-white">
                <View className="items-center w-full max-w-xs">
                    <View className="w-32 h-32 bg-gray-100 rounded-3xl items-center justify-center mb-6">
                        <Text className="text-6xl">📦</Text>
                    </View>
                    <Text className="text-gray-900 text-2xl font-bold text-center mb-3">
                        No Products Yet
                    </Text>
                    <Text className="text-gray-500 text-center text-base">
                        Start building your collection
                    </Text>
                </View>
            </View>
        );
    }

    return (
        <View className="flex-1 bg-white py-5">
            <View className="px-4 pt-4 pb-3 bg-white">
                <Text className="text-2xl font-bold text-gray-900 mb-1">My Collection</Text>
                <View className="flex-row items-center justify-between">
                    <Text className="text-gray-500 text-sm">
                        {products.length} {products.length === 1 ? 'item' : 'items'}
                    </Text>
                    <Text className="text-gray-400 text-sm">
                        {maxProducts - products.length} slots available
                    </Text>
                </View>
            </View>

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ padding: 16, paddingBottom: 100 }}
            >
                <View className="flex-row flex-wrap justify-between">
                    {products.map((item, index) => (
                        <TouchableOpacity
                            key={item.id}
                            style={{ width: cardWidth, marginBottom: 16 }}
                            onPress={() => handleProductPress(item)}
                        >
                            <View className="bg-white rounded-2xl overflow-hidden border border-gray-200">
                                <View className="relative">
                                    {item.imageUri ? (
                                        <Image
                                            source={{ uri: item.imageUri }}
                                            style={{ width: cardWidth, height: cardWidth * 1.2 }}
                                            className="bg-gray-100"
                                            resizeMode="cover"
                                        />
                                    ) : (
                                        <View
                                            style={{ width: cardWidth, height: cardWidth * 1.2 }}
                                            className="bg-gray-50 items-center justify-center"
                                        >
                                            <Text className="text-6xl">📷</Text>
                                        </View>
                                    )}

                                    <TouchableOpacity
                                        onPress={(e) => handleRemoveClick(item.id, item.name, e)}
                                        className="absolute top-2 right-2 bg-red-400 backdrop-blur w-8 h-8 rounded-full items-center justify-center shadow-lg z-10"
                                        activeOpacity={0.8}
                                    >
                                        <Text className="text-white text-lg font-semibold">×</Text>
                                    </TouchableOpacity>

                                    <View className="absolute bottom-2 left-2 bg-white/95 backdrop-blur px-3 py-1.5 rounded-full shadow-lg">
                                        <Text className="text-gray-900 font-bold text-base">
                                            {formatPrice(item.price)}
                                        </Text>
                                    </View>
                                </View>

                                <View className="p-3">
                                    <Text
                                        className="font-semibold text-gray-900 text-base mb-1"
                                        numberOfLines={2}
                                    >
                                        {item.name}
                                    </Text>
                                    <Text className="text-gray-400 text-xs">
                                        {new Date(item.timestamp).toLocaleDateString('en-US', {
                                            month: 'short',
                                            day: 'numeric',
                                            year: 'numeric'
                                        })}
                                    </Text>
                                </View>
                            </View>
                        </TouchableOpacity>
                    ))}
                </View>
            </ScrollView>

            <Modal
                animationType="fade"
                transparent={true}
                visible={deleteModalVisible}
                onRequestClose={() => {
                    setDeleteModalVisible(!deleteModalVisible);
                }}>
                <View className="flex-1 justify-center items-center bg-black/50 p-5">
                    <View className="bg-white rounded-2xl p-6 w-full max-w-sm">
                        <Text className="text-xl font-bold text-gray-900 mb-2">Remove Product</Text>
                        <Text className="text-gray-600 mb-6">
                            Remove "{selectedProduct?.name}" from your collection?
                        </Text>
                        <View className="flex-row justify-end gap-3">
                            <TouchableOpacity
                                onPress={() => setDeleteModalVisible(false)}
                                className="px-5 py-2.5 rounded-lg border border-gray-300"
                            >
                                <Text className="text-gray-700 font-medium">Cancel</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                onPress={confirmRemove}
                                className="px-5 py-2.5 bg-red-500 rounded-lg"
                            >
                                <Text className="text-white font-medium">Remove</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>

            <ProductDetail
                product={viewingProduct}
                visible={detailModalVisible}
                onClose={() => setDetailModalVisible(false)}
            />
        </View>
    );
};