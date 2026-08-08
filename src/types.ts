export interface FlowerQuote {
  id: string;
  name: string;
  flowerType: 'sunflower' | 'rose' | 'orchid' | 'hibiscus' | 'daisy' | 'tulip' | 'lily';
  color: string;
  quote: string;
}

export interface PolaroidPhoto {
  id: string;
  url: string;
  caption: string;
  rotation: number; // e.g. -3 to 3 degrees
}

export interface TimelineMilestone {
  id: string;
  date: string;
  title: string;
  badge: string;
  content: string;
  icon: 'sparkles' | 'chat' | 'heart' | 'flame' | 'plant' | 'home';
}

export interface SongTrack {
  id: string;
  title: string;
  artist: string;
  url: string; // audio source URL or synth fallback type
  duration: string;
  iconColor: string;
}

export interface GratitudeNote {
  id: string;
  text: string;
  color: string;
}

export interface RomanticWebsiteConfig {
  general: {
    recipientName: string;
    recipientNickname: string;
    romanticTitle: string; // e.g., "Cintaku"
    senderName: string;
    birthdayDate: string; // e.g., "22 NOVEMBER"
    passcode: string; // 6-digit passcode e.g., "221123"
    passcodeHint: string;
    passcodeTitle: string;
    giftInstruction: string;
    themeColor:
      | 'sakura-cream'
      | 'sunset-rose'
      | 'velvet-purple'
      | 'midnight-navy'
      | 'emerald-garden'
      | 'lavender-dream'
      | 'soft-peach'
      | 'royal-crimson';
  };
  birthdayWishModal: {
    title: string;
    message: string;
    footerText: string;
  };
  bouquet: {
    title: string;
    subtitle: string;
    instruction: string;
    flowers: FlowerQuote[];
  };
  letter: {
    title: string;
    date: string;
    greeting: string;
    paragraphs: string[];
    ps: string;
    signature: string;
  };
  photos: {
    title: string;
    subtitle: string;
    items: PolaroidPhoto[];
  };
  timeline: {
    title: string;
    subtitle: string;
    milestones: TimelineMilestone[];
  };
  playlist: {
    title: string;
    subtitle: string;
    tracks: SongTrack[];
  };
  gratitudeJar: {
    title: string;
    subtitle: string;
    buttonText: string;
    notes: GratitudeNote[];
  };
  footer: {
    title: string;
    message: string;
    signature: string;
  };
}

export type ViewMode = 'preview';
