import { MD3LightTheme, configureFonts } from 'react-native-paper';

export const NCCL_COLORS = {
    gold: 'rgb(212, 175, 55)',      // Metallic Gold (Brass)
    silver: 'rgb(192, 192, 192)',   // Sterling Silver
    goldVibrant: 'rgb(184, 134, 11)',
    black: '#000000',
    richBlack: '#0D0D0D',
    white: '#FFFFFF',
    grey: '#FAFAFA',                // Platinum Background
    darkGrey: '#1A1A1A',
    error: '#B00020',
};

const fontConfig = {
    displaySmall: {
        fontFamily: 'Inter-Regular',
        fontSize: 36,
    },
    labelLarge: {
        fontFamily: 'Inter-Medium',
        fontSize: 14,
    },
};

export const theme = {
    ...MD3LightTheme,
    colors: {
        ...MD3LightTheme.colors,
        primary: NCCL_COLORS.gold,
        secondary: NCCL_COLORS.silver,
        tertiary: NCCL_COLORS.black,
        background: NCCL_COLORS.white,
        surface: NCCL_COLORS.white,
        error: NCCL_COLORS.error,
        onPrimary: NCCL_COLORS.black,
        onSecondary: NCCL_COLORS.black,
        onSurface: NCCL_COLORS.black,
        outline: NCCL_COLORS.gold,
    },
    fonts: configureFonts({ config: fontConfig }),
};
