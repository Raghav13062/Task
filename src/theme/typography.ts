import { Platform, TextStyle } from 'react-native';

 const family = Platform.select({
  ios: 'System',
  android: 'sans-serif',
  default: 'System',
});

const familyMedium = Platform.select({
  ios: 'System',
  android: 'sans-serif-medium',
  default: 'System',
});

type Variant =
  | 'h1'
  | 'h2'
  | 'h3'
  | 'body'
  | 'bodySmall'
  | 'label'
  | 'caption';

export const text: Record<Variant, TextStyle> = {
  h1: { fontFamily: familyMedium, fontSize: 26, fontWeight: '700', lineHeight: 32 },
  h2: { fontFamily: familyMedium, fontSize: 20, fontWeight: '700', lineHeight: 26 },
  h3: { fontFamily: familyMedium, fontSize: 17, fontWeight: '600', lineHeight: 22 },
  body: { fontFamily: family, fontSize: 15, fontWeight: '400', lineHeight: 21 },
  bodySmall: { fontFamily: family, fontSize: 13, fontWeight: '400', lineHeight: 18 },
  label: { fontFamily: familyMedium, fontSize: 13, fontWeight: '600', lineHeight: 16 },
  caption: { fontFamily: family, fontSize: 11, fontWeight: '400', lineHeight: 14 },
};

export type TextVariant = Variant;
