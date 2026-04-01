const tintColorLight = '#2E7D32';
const tintColorDark = '#4CAF50';

export default {
  light: {
    text: '#11181C',
    background: '#fff',
    tint: tintColorLight,
    icon: '#687076',
    tabIconDefault: '#687076',
    tabIconSelected: tintColorLight,
    card: '#f5f5f5',
    border: '#e0e0e0',
    primary: tintColorLight,
    secondary: '#66BB6A',
  },
  dark: {
    text: '#ECEDEE',
    background: '#151718',
    tint: tintColorDark,
    icon: '#9BA1A6',
    tabIconDefault: '#9BA1A6',
    tabIconSelected: tintColorDark,
    card: '#1C1C1E',
    border: '#38383A',
    primary: tintColorDark,
    secondary: '#81C784',
  },
};

// Category configuration with icons and colors
export const CATEGORY_CONFIG: Record<string, { icon: string; color: string; bgColor: string }> = {
  Food: { icon: 'restaurant-outline', color: '#FF6B6B', bgColor: '#FFE5E5' },
  Travel: { icon: 'airplane-outline', color: '#4ECDC4', bgColor: '#E5F9F7' },
  Shopping: { icon: 'bag-outline', color: '#9B59B6', bgColor: '#F3E5F5' },
  Entertainment: { icon: 'game-controller-outline', color: '#F39C12', bgColor: '#FFF3E0' },
  Bills: { icon: 'receipt-outline', color: '#3498DB', bgColor: '#E3F2FD' },
  Healthcare: { icon: 'medkit-outline', color: '#E74C3C', bgColor: '#FFEBEE' },
  Transportation: { icon: 'car-outline', color: '#1ABC9C', bgColor: '#E0F2F1' },
  Utilities: { icon: 'flash-outline', color: '#F1C40F', bgColor: '#FFFDE7' },
  Rent: { icon: 'home-outline', color: '#8E44AD', bgColor: '#F3E5F5' },
  Groceries: { icon: 'cart-outline', color: '#27AE60', bgColor: '#E8F5E9' },
  Other: { icon: 'ellipsis-horizontal-outline', color: '#95A5A6', bgColor: '#ECEFF1' },
};

// Get category config with fallback
export function getCategoryConfig(category: string | undefined) {
  if (!category) return CATEGORY_CONFIG.Other;
  return CATEGORY_CONFIG[category] || CATEGORY_CONFIG.Other;
}




