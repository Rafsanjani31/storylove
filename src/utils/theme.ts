import { RomanticWebsiteConfig } from '../types';

export type ThemeKey = RomanticWebsiteConfig['general']['themeColor'];

export interface ThemeStyles {
  id: ThemeKey;
  name: string;
  emoji: string;
  bgMain: string;
  headerBg: string;
  headerBorder: string;
  cardBg: string;
  cardBorder: string;
  textPrimary: string;
  textSecondary: string;
  accentBtn: string;
  badgeBg: string;
  isLightMode?: boolean;
}

export const ThemesMap: Record<ThemeKey, ThemeStyles> = {
  'velvet-purple': {
    id: 'velvet-purple',
    name: 'Velvet Passion',
    emoji: '💖',
    bgMain: 'bg-gradient-to-b from-[#25081f] via-[#330c2a] to-[#1c0518] text-pink-50',
    headerBg: 'bg-[#25081f]/90 backdrop-blur-md',
    headerBorder: 'border-pink-400/30',
    cardBg: 'bg-white/[0.05] backdrop-blur-md',
    cardBorder: 'border-pink-400/30',
    textPrimary: 'text-pink-50',
    textSecondary: 'text-pink-200/80',
    accentBtn: 'bg-gradient-to-r from-pink-600 to-rose-600 hover:from-pink-500 hover:to-rose-500 text-white shadow-md',
    badgeBg: 'bg-pink-500/20 text-pink-200 border-pink-400/30',
  },
  'lavender-dream': {
    id: 'lavender-dream',
    name: 'Lavender Romance',
    emoji: '💜',
    bgMain: 'bg-gradient-to-b from-[#180e29] via-[#24153b] to-[#120a21] text-purple-100',
    headerBg: 'bg-[#180e29]/90 backdrop-blur-md',
    headerBorder: 'border-purple-400/30',
    cardBg: 'bg-white/[0.06] backdrop-blur-md',
    cardBorder: 'border-purple-300/30',
    textPrimary: 'text-purple-50',
    textSecondary: 'text-purple-200/80',
    accentBtn: 'bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white shadow-md',
    badgeBg: 'bg-purple-500/20 text-purple-200 border-purple-400/30',
  },
  'sunset-rose': {
    id: 'sunset-rose',
    name: 'Sunset Rose Gold',
    emoji: '🌅',
    bgMain: 'bg-gradient-to-b from-[#2a0c14] via-[#3a101b] to-[#1f070e] text-rose-100',
    headerBg: 'bg-[#2a0c14]/90 backdrop-blur-md',
    headerBorder: 'border-amber-400/30',
    cardBg: 'bg-white/[0.06] backdrop-blur-md',
    cardBorder: 'border-rose-400/30',
    textPrimary: 'text-amber-100',
    textSecondary: 'text-amber-200/70',
    accentBtn: 'bg-gradient-to-r from-rose-600 to-amber-600 hover:from-rose-500 hover:to-amber-500 text-white shadow-md',
    badgeBg: 'bg-rose-500/20 text-rose-200 border-rose-400/30',
  },
  'royal-crimson': {
    id: 'royal-crimson',
    name: 'Royal Crimson Ruby',
    emoji: '🍷',
    bgMain: 'bg-gradient-to-b from-[#2b070f] via-[#3d0a16] to-[#1d0309] text-rose-100',
    headerBg: 'bg-[#2b070f]/90 backdrop-blur-md',
    headerBorder: 'border-rose-500/40',
    cardBg: 'bg-white/[0.06] backdrop-blur-md',
    cardBorder: 'border-rose-500/30',
    textPrimary: 'text-rose-50',
    textSecondary: 'text-rose-200/80',
    accentBtn: 'bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white shadow-md',
    badgeBg: 'bg-rose-600/20 text-rose-200 border-rose-500/30',
  },
  'midnight-navy': {
    id: 'midnight-navy',
    name: 'Midnight Starlight',
    emoji: '🌌',
    bgMain: 'bg-gradient-to-b from-[#0c1226] via-[#161d38] to-[#070b19] text-indigo-50',
    headerBg: 'bg-[#0c1226]/90 backdrop-blur-md',
    headerBorder: 'border-indigo-400/30',
    cardBg: 'bg-white/[0.05] backdrop-blur-md',
    cardBorder: 'border-indigo-400/30',
    textPrimary: 'text-indigo-50',
    textSecondary: 'text-indigo-200/80',
    accentBtn: 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-md',
    badgeBg: 'bg-indigo-500/20 text-indigo-200 border-indigo-400/30',
  },
  'emerald-garden': {
    id: 'emerald-garden',
    name: 'Garden Emerald',
    emoji: '🌿',
    bgMain: 'bg-gradient-to-b from-[#091c15] via-[#122e23] to-[#05130d] text-emerald-50',
    headerBg: 'bg-[#091c15]/90 backdrop-blur-md',
    headerBorder: 'border-emerald-400/30',
    cardBg: 'bg-white/[0.05] backdrop-blur-md',
    cardBorder: 'border-emerald-400/30',
    textPrimary: 'text-emerald-50',
    textSecondary: 'text-emerald-200/80',
    accentBtn: 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-md',
    badgeBg: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/30',
  },
  'sakura-cream': {
    id: 'sakura-cream',
    name: 'Sakura & Cream (Light)',
    emoji: '🌸',
    bgMain: 'bg-gradient-to-b from-[#fff5f7] via-[#fde8ed] to-[#fff0f4] text-rose-950',
    headerBg: 'bg-[#fff0f4]/90 backdrop-blur-md',
    headerBorder: 'border-rose-300/60',
    cardBg: 'bg-white/80 backdrop-blur-md',
    cardBorder: 'border-rose-200/80',
    textPrimary: 'text-rose-950',
    textSecondary: 'text-rose-800/80',
    accentBtn: 'bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white shadow-md',
    badgeBg: 'bg-rose-100 text-rose-800 border-rose-300',
    isLightMode: true,
  },
  'soft-peach': {
    id: 'soft-peach',
    name: 'Soft Peach Glow (Light)',
    emoji: '🍑',
    bgMain: 'bg-gradient-to-b from-[#fff8f5] via-[#fcefe6] to-[#fff3eb] text-orange-950',
    headerBg: 'bg-[#fff3eb]/90 backdrop-blur-md',
    headerBorder: 'border-orange-300/60',
    cardBg: 'bg-white/85 backdrop-blur-md',
    cardBorder: 'border-orange-200/80',
    textPrimary: 'text-orange-950',
    textSecondary: 'text-orange-800/80',
    accentBtn: 'bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white shadow-md',
    badgeBg: 'bg-orange-100 text-orange-800 border-orange-300',
    isLightMode: true,
  },
};

export const getThemeStyles = (themeKey?: ThemeKey): ThemeStyles => {
  return ThemesMap[themeKey || 'sakura-cream'] || ThemesMap['sakura-cream'];
};
