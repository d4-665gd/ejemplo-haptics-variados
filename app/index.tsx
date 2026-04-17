import { HapticButton } from '@/components/HapticButton';
import * as Haptics from 'expo-haptics';
import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function App() {
    const triggerImpact = (style: Haptics.ImpactFeedbackStyle) => {
        Haptics.impactAsync(style);
    };

    const triggerNotification = (type: Haptics.NotificationFeedbackType) => {
        Haptics.notificationAsync(type);
    };

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.content}>
                <View style={styles.header}>
                    <Text style={styles.title}>Ejemplo con Haptics</Text>
                </View>

                <View style={styles.section}>
                    <Text>Intensidades</Text>
                    <HapticButton
                        text='Intensidad Ligera'
                        icon='flash-outline'
                        buttonColor='#eff'
                        textColor='#17f'
                        onPress={() => triggerImpact(Haptics.ImpactFeedbackStyle.Light)}
                    />

                    <HapticButton
                        text='Intensidad Ligera'
                        icon='flash-outline'
                        buttonColor='#bdf'
                        textColor='#16c'
                        onPress={() => triggerImpact(Haptics.ImpactFeedbackStyle.Medium)}
                    />

                    <HapticButton
                        text='Intensidad Ligera'
                        icon='flash-outline'
                        buttonColor='#9cf'
                        textColor='#04a'
                        onPress={() => triggerImpact(Haptics.ImpactFeedbackStyle.Heavy)}
                    />
                </View>

                <View style={styles.section}>
                    <HapticButton
                        text='1 Vibración'
                        icon='radio-button-on'
                        buttonColor='#9cf'
                        textColor='#04a'
                        onPress={() => triggerImpact(Haptics.ImpactFeedbackStyle.Medium)}
                    />
                    <HapticButton
                        text='Vibración Exito'
                        icon='radio-button-on'
                        buttonColor='#9cf'
                        textColor='#04a'
                        onPress={() => triggerNotification(Haptics.NotificationFeedbackType.Error)}
                    />

                </View>

            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FAFAFA',
    },
    content: {
        padding: 24,
        paddingTop: 40,
    },
    header: {
        marginBottom: 40,
        alignItems: 'center',
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#212121',
    },
    subtitle: {
        fontSize: 16,
        color: '#757575',
        marginTop: 4,
    },
    section: {
        marginBottom: 30,
    },
    sectionLabel: {
        fontSize: 14,
        fontWeight: '700',
        color: '#9E9E9E',
        textTransform: 'uppercase',
        letterSpacing: 1,
        marginBottom: 12,
        marginLeft: 4,
    },
});
