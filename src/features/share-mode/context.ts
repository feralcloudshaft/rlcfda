// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { createContext, useContext } from 'react';

export interface ShareModeValue {
  shareMode: boolean;
  toggleShareMode: () => void;
}

export const ShareModeContext = createContext<ShareModeValue>({ shareMode: false, toggleShareMode: () => {} });

export function useShareMode(): ShareModeValue {
  return useContext(ShareModeContext);
}
