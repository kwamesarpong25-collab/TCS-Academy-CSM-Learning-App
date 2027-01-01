import { useState } from 'react';
import { Download, Smartphone, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'sidebar' | 'compact';
}

export function PWAInstallButton({ variant = 'sidebar' }: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, isAndroid, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      await install();
    } else {
      setShowGuide(true);
    }
  };

  const label = isInstallable
    ? 'Install App'
    : isAndroid
    ? 'Install on Android'
    : isIOS
    ? 'Install on iOS'
    : 'Install on Phone';

  return (
    <>
      {variant === 'compact' ? (
        <button
          type="button"
          onClick={handleClick}
          className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-500 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Download className="h-3.5 w-3.5" />
          Install
        </button>
      ) : (
        <button
          type="button"
          onClick={handleClick}
          className="flex w-full items-center gap-2.5 rounded-lg border border-indigo-500/40 bg-indigo-500/15 px-3 py-2 text-sm font-medium text-indigo-200 transition-colors hover:bg-indigo-500/25 hover:text-white cursor-pointer"
        >
          <Smartphone className="h-4 w-4 shrink-0 text-indigo-300" />
          <span className="truncate">{label}</span>
        </button>
      )}

      {showGuide && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs"
          onClick={() => setShowGuide(false)}
        >
          <div
            className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-indigo-600">Install as Mobile App</p>
                <h3 className="mt-1 font-display text-lg font-bold text-slate-900">
                  {isIOS ? 'Add to iPhone / iPad' : 'Install on Samsung / Android'}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close install guide"
                onClick={() => setShowGuide(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {isIOS ? (
              <ol className="mt-4 space-y-2.5 pl-5 text-sm leading-relaxed text-slate-700 list-decimal">
                <li>Open the published app link in <strong>Safari</strong>.</li>
                <li>Tap the <strong>Share</strong> icon in the toolbar.</li>
                <li>Scroll down and tap <strong>Add to Home Screen</strong>.</li>
              </ol>
            ) : (
              <ol className="mt-4 space-y-2.5 pl-5 text-sm leading-relaxed text-slate-700 list-decimal">
                <li>Open the published app link on your Samsung phone in <strong>Chrome</strong> or <strong>Samsung Internet</strong>.</li>
                <li>Tap the browser menu (<strong>⋮</strong> in Chrome, or <strong>≡</strong> in Samsung Internet).</li>
                <li>Tap <strong>Install app</strong> or <strong>Add page to → Home screen</strong>.</li>
                <li>Launch <strong>Digital Marketing Academy™</strong> straight from your home screen — works offline too.</li>
              </ol>
            )}

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="mt-6 w-full rounded-lg bg-slate-900 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 cursor-pointer"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </>
  );
}
