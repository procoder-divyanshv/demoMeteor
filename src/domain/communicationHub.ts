export type OrbitType = 'LEO' | 'MEO' | 'GEO';

export interface CommunicationSystem {
  spaceAssets: {
    satellite: {
      name: string;
      orbit: OrbitType;
    }[];
  };
  emergencyRecipients?: string[];
  publicBroadcastChannels?: string[];
}
