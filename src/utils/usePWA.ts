import { useState, useEffect } from 'react';

let earlyDeferredPrompt: any = null;
const promptListeners = new Set<(e: any) => void>();

if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (e: Event) => {
    e.preventDefault();
    earlyDeferredPrompt = e;
    promptListeners.forEach((cb) => cb(e));
  });

  window.addEventListener('appinstalled', () => {
    earlyDeferredPrompt = null;
    promptListeners.forEach((cb) => cb(null));
  });
}

export function usePWA() {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(() => earlyDeferredPrompt);
  const [isInstalled, setIsInstalled] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return (
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as any).standalone === true
    );
  });
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  useEffect(() => {
    if (earlyDeferredPrompt && !deferredPrompt) {
      setDeferredPrompt(earlyDeferredPrompt);
    }

    const onPromptChange = (e: any) => {
      setDeferredPrompt(e);
      if (e === null) {
        setIsInstalled(true);
      }
    };

    promptListeners.add(onPromptChange);
    return () => {
      promptListeners.delete(onPromptChange);
    };
  }, [deferredPrompt]);

  const promptInstall = async () => {
    const promptEvent = deferredPrompt || earlyDeferredPrompt;
    if (promptEvent) {
      try {
        await promptEvent.prompt();
        const { outcome } = await promptEvent.userChoice;
        if (outcome === 'accepted') {
          setIsInstalled(true);
        }
      } catch (err) {
        console.error('Install prompt error:', err);
        setIsModalOpen(true);
      } finally {
        earlyDeferredPrompt = null;
        setDeferredPrompt(null);
      }
    } else {
      setIsModalOpen(true);
    }
  };

  return {
    canInstallNatively: !!(deferredPrompt || earlyDeferredPrompt),
    isInstalled,
    isModalOpen,
    openModal: () => setIsModalOpen(true),
    closeModal: () => setIsModalOpen(false),
    promptInstall
  };
}
