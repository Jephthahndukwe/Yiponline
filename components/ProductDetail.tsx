import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, Modal, Dimensions, ScrollView } from 'react-native';
import { Product } from '@/types/product';
import { MaterialIcons } from '@expo/vector-icons';
import { useProducts } from '@/contexts/ProductContext';
import Toast from 'react-native-toast-message';

const { width, height } = Dimensions.get('window');

type ProductDetailProps = {
    product: Product | null;
    visible: boolean;
    onClose: () => void;
};

const formatPrice = (priceString: string) => {
    const number = parseFloat(priceString.replace(/[^0-9.-]+/g, ""));
    return '₦' + number.toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
};

export const ProductDetail: React.FC<ProductDetailProps> = ({ product, visible, onClose }) => {
    if (!product) return null;
    const { removeProduct } = useProducts();
    const [selectedProduct, setSelectedProduct] = useState<{ id: string, name: string } | null>(null);
    const [deleteModalVisible, setDeleteModalVisible] = useState(false);

    const confirmRemove = () => {
        if (selectedProduct) {
            removeProduct(selectedProduct.id);
            setSelectedProduct(null);
            Toast.show({
                type: 'success',
                text1: 'Success',
                text2: 'Product removed successfully!',
                position: 'bottom',
                bottomOffset: 80,
            });
            onClose();
        }
    };

    return (
        <Modal
            animationType="slide"
            transparent={true}
            visible={visible}
            onRequestClose={onClose}
            statusBarTranslucent={true}
        >
            <View className="flex-1 bg-white">
                <View className="h-80 bg-gray-50">
                    {product.imageUri ? (
                        <Image
                            source={{ uri: product.imageUri }}
                            className="w-full h-full"
                            resizeMode="cover"
                        />
                    ) : (
                        <View className="flex-1 items-center justify-center bg-gray-100">
                            <Text className="text-8xl">📷</Text>
                        </View>
                    )}

                    <TouchableOpacity
                        onPress={onClose}
                        className="absolute top-12 left-4 w-10 h-10 bg-black/30 rounded-full items-center justify-center"
                    >
                        <MaterialIcons name="arrow-back" size={24} color="white" />
                    </TouchableOpacity>
                </View>

                <View className="flex-1 -mt-8 bg-white rounded-t-3xl p-6">
                    <ScrollView showsVerticalScrollIndicator={false}>
                        <View className="flex-row justify-between items-start mb-4">
                            <Text className="text-2xl font-bold text-gray-900 flex-1 pr-4">
                                {product.name}
                            </Text>
                            <View className="bg-blue-50 px-4 py-2 rounded-full">
                                <Text className="text-blue-600 font-bold text-lg">
                                    {formatPrice(product.price)}
                                </Text>
                            </View>
                        </View>

                        <View className="h-px bg-gray-100 my-4" />

                        <View className="mb-6">
                            <Text className="text-lg font-semibold text-gray-900 mb-3">Details</Text>
                            <View className="space-y-4">
                                <View className="flex-row items-center">
                                    <View className="w-8 h-8 bg-blue-50 rounded-lg items-center justify-center mr-3">
                                        <MaterialIcons name="calendar-today" size={16} color="#3b82f6" />
                                    </View>
                                    <View className="flex-1">
                                        <Text className="text-gray-500 text-sm">Date Added</Text>
                                        <Text className="text-gray-900 font-medium">
                                            {new Date(product.timestamp).toLocaleDateString('en-US', {
                                                year: 'numeric',
                                                month: 'long',
                                                day: 'numeric',
                                            })}
                                        </Text>
                                    </View>
                                </View>

                                <View className="flex-row items-center mt-4">
                                    <View className="w-8 h-8 bg-blue-50 rounded-lg items-center justify-center mr-3">
                                        <MaterialIcons name="fingerprint" size={16} color="#3b82f6" />
                                    </View>
                                    <View className="flex-1">
                                        <Text className="text-gray-500 text-sm">Product ID</Text>
                                        <Text className="text-gray-900 font-medium">
                                            #{product.id.slice(-6).toUpperCase()}
                                        </Text>
                                    </View>
                                </View>
                            </View>

                            <View className="mt-8 space-y-3">
                                <TouchableOpacity
                                    onPress={() => {
                                        setSelectedProduct({ id: product.id, name: product.name });
                                        setDeleteModalVisible(true);
                                    }}
                                    className="border border-red-400 py-4 rounded-xl items-center justify-center mt-5"
                                    activeOpacity={0.9}
                                >
                                    <Text className="text-red-500 font-semibold text-base">Delete Product</Text>
                                </TouchableOpacity>
                                
                                <Modal
                                    animationType="fade"
                                    transparent={true}
                                    visible={deleteModalVisible}
                                    onRequestClose={() => setDeleteModalVisible(false)}
                                >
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
                                                    onPress={() => {
                                                        confirmRemove();
                                                        setDeleteModalVisible(false);
                                                    }}
                                                    className="px-5 py-2.5 bg-red-500 rounded-lg"
                                                >
                                                    <Text className="text-white font-medium">Remove</Text>
                                                </TouchableOpacity>
                                            </View>
                                        </View>
                                    </View>
                                </Modal>
                            </View>
                        </View>
                    </ScrollView>
                </View>
            </View>
        </Modal>
    );
};
