import React from 'react';
import { View, StyleSheet, SafeAreaView, StatusBar, useColorScheme, Text, TextProps, ViewProps } from 'react-native';
import { Colors } from '../constants/Colors';
import { Typography } from '../constants/Typography';

/**
 * Screen Wrapper Component
 */
export const Screen: React.FC<ViewProps> = ({ children, style, ...props }) => {
    const colorScheme = useColorScheme() ?? 'light';
    const theme = Colors[colorScheme];

    return (
        <SafeAreaView style={[styles.screen, { backgroundColor: theme.background }]}>
            <StatusBar barStyle={colorScheme === 'dark' ? 'light-content' : 'dark-content'} />
            <View style={[styles.container, style]} {...props}>
                {children}
            </View>
        </SafeAreaView>
    );
};

/**
 * Typography Components
 */
export const AppText: React.FC<TextProps & { variant?: keyof typeof Typography.fontSize }> = ({
    children,
    variant = 'md',
    style,
    ...props
}) => {
    const colorScheme = useColorScheme() ?? 'light';
    const theme = Colors[colorScheme];

    return (
        <Text
            style={[
                {
                    color: theme.text,
                    fontSize: Typography.fontSize[variant],
                    lineHeight: Typography.fontSize[variant] * Typography.lineHeight.normal,
                },
                style
            ]}
            {...props}
        >
            {children}
        </Text>
    );
};

export const Heading: React.FC<TextProps & { level?: 1 | 2 | 3 }> = ({
    children,
    level = 1,
    style,
    ...props
}) => {
    const colorScheme = useColorScheme() ?? 'light';
    const theme = Colors[colorScheme];
    const size = level === 1 ? 'heading' : level === 2 ? 'xxl' : 'xl';

    return (
        <Text
            style={[
                {
                    color: theme.text,
                    fontSize: Typography.fontSize[size],
                    fontWeight: 'bold',
                    lineHeight: Typography.fontSize[size] * Typography.lineHeight.tight,
                },
                style
            ]}
            {...props}
        >
            {children}
        </Text>
    );
};

const styles = StyleSheet.create({
    screen: {
        flex: 1,
    },
    container: {
        flex: 1,
        paddingHorizontal: 20,
    },
});
