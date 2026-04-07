import React, { useState, useEffect, useCallback } from 'react';
import { MapPin, Copy, RefreshCw, Compass, AlertCircle, MessageCircle, MessageSquare } from 'lucide-react';
import { useLang } from '../contexts/LanguageContext';
import translations from '../data/translations';
import clsx from 'clsx';

export default function GPSScreen() {
  const { lang } = useLang();
  const t = translations[lang] || translations.en;
  const gps = t.gps;

  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);
  const [watchId, setWatchId] = useState(null);

  const startWatching = useCallback(() => {
    setLoading(true);
    setError(null);

    if (!navigator.geolocation) {
      setError(gps.error);
      setLoading(false);
      return;
    }

    const id = navigator.geolocation.watchPosition(
      (pos) => {
        setLocation({
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
          altitude: pos.coords.altitude,
          accuracy: pos.coords.accuracy,
          timestamp: pos.timestamp,
        });
        setLoading(false);
        setError(null);
      },
      (err) => {
        setError(gps.error);
        setLoading(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 5000,
      }
    );
    setWatchId(id);
  }, [gps.error]);

  useEffect(() => {
    startWatching();
    return () => {
      if (watchId !== null) {
        navigator.geolocation?.clearWatch(watchId);
      }
    };
  }, []);

  const copyCoords = async () => {
    if (!location) return;
    const text = `${gps.share_message}\n${gps.latitude}: ${location.latitude.toFixed(6)}\n${gps.longitude}: ${location.longitude.toFixed(6)}${location.accuracy ? `\n${gps.accuracy}: ${location.accuracy.toFixed(0)}${gps.meters}` : ''}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      if (navigator.vibrate) navigator.vibrate([50, 30, 50]);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // fallback
    }
  };

  const shareWhatsApp = () => {
    if (!location) return;
    const msg = `${gps.share_message}\n${gps.latitude}: ${location.latitude.toFixed(6)}\n${gps.longitude}: ${location.longitude.toFixed(6)}${location.accuracy ? `\n${gps.accuracy}: ±${location.accuracy.toFixed(0)}${gps.meters}` : ''}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank');
  };

  const shareSMS = () => {
    if (!location) return;
    const msg = `${gps.share_message}\n${gps.latitude}: ${location.latitude.toFixed(6)}\n${gps.longitude}: ${location.longitude.toFixed(6)}`;
    window.location.href = `sms:?body=${encodeURIComponent(msg)}`;
  };

  const formatCoord = (val, decimals = 6) => {
    if (val === null || val === undefined) return '—';
    return val.toFixed(decimals);
  };

  return (
    <div data-testid="gps-screen" className="flex flex-col min-h-full pb-20 screen-enter">
      {/* Header */}
      <div className="px-5 pt-5 pb-4 border-b border-[var(--border)]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[var(--secondary)] bg-opacity-15 flex items-center justify-center">
            <MapPin size={20} className="text-[var(--secondary)]" />
          </div>
          <div>
            <h1 className="text-xl font-black text-[var(--text-primary)]">{gps.title}</h1>
            <p className="text-xs text-[var(--text-secondary)]">{gps.subtitle}</p>
          </div>
        </div>
      </div>

      <div className="flex-1 px-5 py-5 flex flex-col gap-4">
        {loading && !location && (
          <div data-testid="gps-loading" className="flex flex-col items-center justify-center py-12 gap-3">
            <div className="w-14 h-14 rounded-full border-4 border-[var(--secondary)] border-t-transparent animate-spin" />
            <p className="text-sm font-medium text-[var(--text-secondary)]">{gps.acquiring}</p>
          </div>
        )}

        {error && !location && (
          <div data-testid="gps-error" className="flex flex-col items-center gap-3 py-8">
            <AlertCircle size={40} className="text-[var(--primary)]" />
            <p className="font-bold text-[var(--text-primary)] text-center">{gps.error}</p>
            <p className="text-xs text-[var(--text-secondary)] text-center">{gps.error_hint}</p>
            <button
              data-testid="gps-retry-btn"
              onClick={startWatching}
              className="flex items-center gap-2 px-5 py-3 rounded-xl bg-[var(--secondary)] text-white font-bold touch-active"
            >
              <RefreshCw size={16} />
              {gps.retry}
            </button>
          </div>
        )}

        {location && (
          <div data-testid="gps-data" className="flex flex-col gap-3 animate-fade-in">
            {/* Live indicator */}
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[var(--success)] animate-pulse" />
              <span className="text-xs font-bold text-[var(--success)] uppercase tracking-wide">Live GPS</span>
              {loading && <RefreshCw size={12} className="text-[var(--text-secondary)] animate-spin" />}
            </div>

            {/* Latitude */}
            <div className="bg-[var(--surface)] rounded-2xl p-4 border border-[var(--border)]">
              <div className="flex items-center gap-2 mb-1">
                <Compass size={14} className="text-[var(--secondary)]" />
                <span className="text-xs font-bold uppercase tracking-widest text-[var(--text-secondary)]">
                  {gps.latitude}
                </span>
              </div>
              <p
                data-testid="gps-latitude"
                className="font-mono text-3xl font-black text-[var(--text-primary)] tracking-tight"
              >
                {formatCoord(location.latitude)}
              </p>
            </div>

            {/* Longitude */}
            <div className="bg-[var(--surface)] rounded-2xl p-4 border border-[var(--border)]">
              <div className="flex items-center gap-2 mb-1">
                <Compass size={14} className="text-[var(--secondary)]" />
                <span className="text-xs font-bold uppercase tracking-widest text-[var(--text-secondary)]">
                  {gps.longitude}
                </span>
              </div>
              <p
                data-testid="gps-longitude"
                className="font-mono text-3xl font-black text-[var(--text-primary)] tracking-tight"
              >
                {formatCoord(location.longitude)}
              </p>
            </div>

            {/* Accuracy + Altitude Row */}
            <div className="flex gap-3">
              {location.accuracy !== null && (
                <div className="flex-1 bg-[var(--surface)] rounded-xl p-3 border border-[var(--border)]">
                  <span className="text-xs font-bold uppercase text-[var(--text-secondary)]">{gps.accuracy}</span>
                  <p data-testid="gps-accuracy" className="font-mono text-lg font-black text-[var(--text-primary)] mt-0.5">
                    ±{location.accuracy.toFixed(0)}{gps.meters}
                  </p>
                </div>
              )}
              {location.altitude !== null && location.altitude !== undefined && (
                <div className="flex-1 bg-[var(--surface)] rounded-xl p-3 border border-[var(--border)]">
                  <span className="text-xs font-bold uppercase text-[var(--text-secondary)]">{gps.altitude}</span>
                  <p className="font-mono text-lg font-black text-[var(--text-primary)] mt-0.5">
                    {location.altitude.toFixed(0)}{gps.meters}
                  </p>
                </div>
              )}
            </div>

            {/* Copy Button */}
            <button
              data-testid="gps-copy-btn"
              onClick={copyCoords}
              className={clsx(
                'w-full min-h-[52px] rounded-xl font-bold text-base flex items-center justify-center gap-2 transition-all duration-150 touch-active',
                copied
                  ? 'bg-[var(--success)] text-white'
                  : 'bg-[var(--secondary)] text-white hover:brightness-110'
              )}
            >
              <Copy size={18} />
              {copied ? gps.copied : gps.copy}
            </button>

            {/* Share Row */}
            <div className="flex gap-2">
              <button
                data-testid="gps-share-whatsapp"
                onClick={shareWhatsApp}
                className="flex-1 flex items-center justify-center gap-2 min-h-[48px] rounded-xl font-bold text-sm text-white touch-active hover:brightness-110 transition-all"
                style={{ backgroundColor: '#25D366' }}
              >
                <MessageCircle size={16} />
                {gps.share_whatsapp}
              </button>
              <button
                data-testid="gps-share-sms"
                onClick={shareSMS}
                className="flex-1 flex items-center justify-center gap-2 min-h-[48px] rounded-xl font-bold text-sm border border-[var(--border)] text-[var(--text-primary)] touch-active bg-[var(--surface)] hover:border-[var(--secondary)] transition-all"
              >
                <MessageSquare size={16} />
                {gps.share_sms}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
