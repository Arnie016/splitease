import React from 'react';
import { TouchableOpacity, Alert, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { haptics } from '@/hooks/useHaptics';

interface InfoTooltipProps {
    title: string;
    message: string;
    size?: number;
    color?: string;
    inline?: boolean;
}

/**
 * InfoTooltip - A small info icon that shows a helpful alert when tapped.
 * Use this to explain unfamiliar terms or provide context.
 */
export function InfoTooltip({
    title,
    message,
    size = 16,
    color = '#64748B',
    inline = false
}: InfoTooltipProps) {
    const handlePress = () => {
        haptics.light();
        Alert.alert(title, message, [{ text: 'Got it', style: 'default' }]);
    };

    return (
        <TouchableOpacity
            style={[styles.container, inline && styles.inline]}
            onPress={handlePress}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            activeOpacity={0.7}
        >
            <Ionicons name="information-circle-outline" size={size} color={color} />
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 2,
    },
    inline: {
        marginLeft: 6,
    },
});

export default InfoTooltip;
