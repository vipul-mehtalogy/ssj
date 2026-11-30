export {};

declare global {
  interface Window {
    dataLayer: Record<string, unknown>[];
    gtag: (command: string, targetId: string, config?: Record<string, unknown>) => void;
  }
}
