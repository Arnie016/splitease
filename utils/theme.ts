import Colors from '@/constants/Colors';

export function getColors(colorScheme: 'light' | 'dark') {
  const palette = colorScheme === 'dark' ? Colors.dark : Colors.light;

  return {
    ...palette,
    surface: palette.card,
    muted: colorScheme === 'dark' ? '#A1A1AA' : '#64748B',
    success: '#1F8A4C',
    danger: '#D9485F',
    shadow: '#000000',
  };
}
