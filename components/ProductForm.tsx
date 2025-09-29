import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, Image, Linking } from 'react-native';
import Toast from 'react-native-toast-message';
import * as ImagePicker from 'expo-image-picker';
import { useProducts } from '@/contexts/ProductContext';

export const ProductForm = () => {
    const [name, setName] = useState('');
    const [price, setPrice] = useState('');
    const [imageUri, setImageUri] = useState<string | null>(null);
    const { addProduct, products, maxProducts } = useProducts();

    const pickImage = async () => {
        try {
            const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();

            if (status !== 'granted') {
                Alert.alert(
                    'Permission Required',
                    'Please enable camera roll permissions in your device settings to upload images.',
                    [
                        {
                            text: 'Cancel',
                            style: 'cancel',
                        },
                        {
                            text: 'Open Settings',
                            onPress: () => {
                                Linking.openSettings();
                            },
                        },
                    ]
                );
                return;
            }

            const result = await ImagePicker.launchImageLibraryAsync({
                mediaTypes: ImagePicker.MediaTypeOptions.Images,
                allowsEditing: true,
                aspect: [4, 3],
                quality: 0.8,
            });

            if (!result.canceled && result.assets && result.assets.length > 0) {
                const selectedAsset = result.assets[0];
                if (selectedAsset.uri) {
                    setImageUri(selectedAsset.uri);
                }
            }
        } catch (error) {
            console.error('Error picking image:', error);
            Alert.alert(
                'Error',
                'Failed to pick an image. Please try again or select a different image.'
            );
        }
    };

    const handleSubmit = () => {
        if (!name.trim() || !price.trim()) {
            Alert.alert('Error', 'Please fill in all fields');
            return;
        }

        const priceValue = parseFloat(price.replace(/[^0-9.]/g, ''));
        if (isNaN(priceValue) || priceValue <= 0) {
            Alert.alert('Error', 'Please enter a valid price');
            return;
        }

        addProduct({
            name: name.trim(),
            price: `₦${priceValue.toFixed(2)}`,
            ...(imageUri && { imageUri }),
        });

        Toast.show({
            type: 'success',
            text1: 'Success',
            text2: 'Product added successfully!',
            position: 'bottom',
            bottomOffset: 80,
        });

        setName('');
        setPrice('');
        setImageUri(null);
    };

    return (
        <View className="p-6">
            <Text className="text-2xl font-bold text-gray-800 mb-6">Add New Product</Text>

            <View className="mb-6">
                <Text className="text-gray-700 font-medium mb-2">Product Name</Text>
                <TextInput
                    className="bg-white border-2 border-gray-200 rounded-xl p-4 text-gray-800 text-base"
                    placeholder="Enter product name"
                    placeholderTextColor="#9CA3AF"
                    value={name}
                    onChangeText={setName}
                />
            </View>

            <View className="mb-6">
                <Text className="text-gray-700 font-medium mb-2">Price</Text>
                <View className="flex-row items-center bg-white border-2 border-gray-200 rounded-xl overflow-hidden">
                    <Text className="px-4 text-gray-500 font-medium">₦</Text>
                    <TextInput
                        className="flex-1 p-4 text-gray-800 text-base"
                        placeholder="0.00"
                        placeholderTextColor="#9CA3AF"
                        value={price}
                        onChangeText={(text) => {
                            const formatted = text.replace(/[^0-9.]/g, '');
                            if (formatted === '' || /^\d*\.?\d*$/.test(formatted)) {
                                setPrice(formatted);
                            }
                        }}
                        keyboardType="decimal-pad"
                    />
                </View>
            </View>

            <View className="mb-8">
                <Text className="text-gray-700 font-medium mb-2">Product Image</Text>
                <TouchableOpacity
                    onPress={pickImage}
                    className="border-2 border-dashed border-gray-300 rounded-2xl p-6 items-center justify-center bg-white"
                    activeOpacity={0.8}
                >
                    {imageUri ? (
                        <Image
                            source={{ uri: imageUri }}
                            className="w-full h-48 rounded-xl"
                            resizeMode="cover"
                        />
                    ) : (
                        <View className="items-center">
                            <View className="w-16 h-16 bg-blue-50 rounded-full items-center justify-center mb-3">
                                <Text className="text-blue-500 text-2xl">+</Text>
                            </View>
                            <Text className="text-gray-500 text-center">Tap to upload product photo</Text>
                            <Text className="text-gray-400 text-sm mt-1">JPEG or PNG (max 5MB)</Text>
                        </View>
                    )}
                </TouchableOpacity>
            </View>

            <TouchableOpacity
                onPress={handleSubmit}
                disabled={products.length >= maxProducts}
                activeOpacity={0.9}
                className={`py-5 rounded-xl items-center justify-center shadow-lg ${products.length >= maxProducts
                    ? 'bg-gray-300'
                    : 'bg-blue-500'
                    }`}
            >
                <Text className="text-white font-bold text-lg">
                    {products.length >= maxProducts ? 'Maximum 5 Products Reached' : 'Add to Collection'}
                </Text>
                {products.length < maxProducts && (
                    <Text className="text-blue-100 text-sm mt-1">
                        {products.length} of {maxProducts} products added
                    </Text>
                )}
            </TouchableOpacity>
        </View>
    );
};
