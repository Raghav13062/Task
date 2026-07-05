import { Platform, ViewStyle } from 'react-native';


const shadow = (elevation: number, opacity: number, radius: number): ViewStyle =>
  Platform.select({
    android: { elevation },
    default: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: elevation / 2 },
      shadowOpacity: opacity,
      shadowRadius: radius,
    },
  }) as ViewStyle;

export const shadows = {
  none: {} as ViewStyle,
  sm: shadow(2, 0.08, 3),
  md: shadow(4, 0.12, 6),
  lg: shadow(8, 0.16, 12),
};
