'use client';

import { useState } from 'react';
import { Bell, Shield, Globe, Moon, Eye, EyeOff, Smartphone, Key, LogOut, ChevronRight, Check } from 'lucide-react';
import clsx from 'clsx';

interface ToggleProps {
  enabled: boolean;
  onChange: () => void;
}

function Toggle({ enabled, onChange }: ToggleProps) {
  return (
    <button
      onClick={onChange}
      className={clsx(
        'relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none',
        enabled ? 'bg-blue-600' : 'bg-slate-600'
      )}
    >
      <span
        className={clsx(
          'inline-block h-4 w-4 transform rounded-full bg-white transition-transform',
          enabled ? 'translate-x-6' : 'translate-x-1'
        )}
      />
    </button>
  );
}

export default function Settings() {
  const [notifications, setNotifications] = useState(true);
  const [twoFactor, setTwoFactor] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [biometrics, setBiometrics] = useState(false);
  const [hideBalance, setHideBalance] = useState(false);
  const [currency, setCurrency] = useState('USD');
  const [language, setLanguage] = useState('English');
  const [saved, setSaved] = useState(false);

  const currencies = ['USD', 'EUR', 'GBP', 'JPY', 'AUD'];
  const languages = ['English', 'Spanish', 'French', 'German', 'Japanese'];

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Settings</h1>
        <p className="text-slate-400 text-sm mt-1">Manage your account preferences</p>
      </div>

      {/* Profile */}
      <div className="bg-slate-800 rounded-2xl p-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
            JD
          </div>
          <div className="flex-1">
            <h3 className="text-white font-semibold text-lg">John Doe</h3>
            <p className="text-slate-400 text-sm">john@example.com</p>
            <p className="text-slate-500 text-xs mt-1">Member since January 2022</p>
          </div>
          <button className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white text-sm rounded-xl transition-colors">
            Edit
          </button>
        </div>
      </div>

      {/* Notifications */}
      <div className="bg-slate-800 rounded-2xl p-6 space-y-4">
        <div className="flex items-center gap-2 mb-2">
          <Bell className="w-5 h-5 text-blue-400" />
          <h3 className="text-white font-semibold">Notifications</h3>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-white text-sm font-medium">Push Notifications</p>
            <p className="text-slate-400 text-xs mt-0.5">Receive alerts for transactions</p>
          </div>
          <Toggle enabled={notifications} onChange={() => setNotifications(!notifications)} />
        </div>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-white text-sm font-medium">Price Alerts</p>
            <p className="text-slate-400 text-xs mt-0.5">Get notified on price movements</p>
          </div>
          <Toggle enabled={false} onChange={() => {}} />
        </div>
      </div>

      {/* Security */}
      <div className="bg-slate-800 rounded-2xl p-6 space-y-4">
        <div className="flex items-center gap-2 mb-2">
          <Shield className="w-5 h-5 text-green-400" />
          <h3 className="text-white font-semibold">Security</h3>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-white text-sm font-medium">Two-Factor Authentication</p>
            <p className="text-slate-400 text-xs mt-0.5">Add an extra layer of security</p>
          </div>
          <Toggle enabled={twoFactor} onChange={() => setTwoFactor(!twoFactor)} />
        </div>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-white text-sm font-medium">Biometric Login</p>
            <p className="text-slate-400 text-xs mt-0.5">Use fingerprint or face ID</p>
          </div>
          <Toggle enabled={biometrics} onChange={() => setBiometrics(!biometrics)} />
        </div>
        <button className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-slate-700 transition-colors">
          <div className="flex items-center gap-3">
            <Key className="w-4 h-4 text-slate-400" />
            <span className="text-white text-sm">Change Password</span>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-400" />
        </button>
        <button className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-slate-700 transition-colors">
          <div className="flex items-center gap-3">
            <Smartphone className="w-4 h-4 text-slate-400" />
            <span className="text-white text-sm">Manage Devices</span>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-400" />
        </button>
      </div>

      {/* Appearance & Privacy */}
      <div className="bg-slate-800 rounded-2xl p-6 space-y-4">
        <div className="flex items-center gap-2 mb-2">
          <Moon className="w-5 h-5 text-purple-400" />
          <h3 className="text-white font-semibold">Appearance & Privacy</h3>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-white text-sm font-medium">Dark Mode</p>
            <p className="text-slate-400 text-xs mt-0.5">Use dark color theme</p>
          </div>
          <Toggle enabled={darkMode} onChange={() => setDarkMode(!darkMode)} />
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {hideBalance ? <EyeOff className="w-4 h-4 text-slate-400" /> : <Eye className="w-4 h-4 text-slate-400" />}
            <div>
              <p className="text-white text-sm font-medium">Hide Balance</p>
              <p className="text-slate-400 text-xs mt-0.5">Mask your portfolio value</p>
            </div>
          </div>
          <Toggle enabled={hideBalance} onChange={() => setHideBalance(!hideBalance)} />
        </div>
      </div>

      {/* Preferences */}
      <div className="bg-slate-800 rounded-2xl p-6 space-y-4">
        <div className="flex items-center gap-2 mb-2">
          <Globe className="w-5 h-5 text-yellow-400" />
          <h3 className="text-white font-semibold">Preferences</h3>
        </div>

        {/* Currency */}
        <div>
          <p className="text-white text-sm font-medium mb-2">Display Currency</p>
          <div className="flex gap-2 flex-wrap">
            {currencies.map((c) => (
              <button
                key={c}
                onClick={() => setCurrency(c)}
                className={clsx(
                  'px-3 py-1.5 rounded-lg text-sm font-medium transition-colors',
                  currency === c ? 'bg-blue-600 text-white' : 'bg-slate-700 text-slate-400 hover:text-white'
                )}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Language */}
        <div>
          <p className="text-white text-sm font-medium mb-2">Language</p>
          <div className="flex gap-2 flex-wrap">
            {languages.map((lang) => (
              <button
                key={lang}
                onClick={() => setLanguage(lang)}
                className={clsx(
                  'px-3 py-1.5 rounded-lg text-sm font-medium transition-colors',
                  language === lang ? 'bg-blue-600 text-white' : 'bg-slate-700 text-slate-400 hover:text-white'
                )}
              >
                {lang}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Save & Logout */}
      <div className="space-y-3">
        <button
          onClick={handleSave}
          className={clsx(
            'w-full flex items-center justify-center gap-2 py-3 rounded-2xl font-semibold transition-all',
            saved ? 'bg-green-600 text-white' : 'bg-blue-600 hover:bg-blue-500 text-white'
          )}
        >
          {saved ? <Check className="w-5 h-5" /> : null}
          {saved ? 'Saved!' : 'Save Changes'}
        </button>
        <button className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl font-semibold bg-slate-800 hover:bg-red-900/30 text-red-400 hover:text-red-300 border border-slate-700 hover:border-red-800 transition-all">
          <LogOut className="w-5 h-5" />
          Sign Out
        </button>
      </div>
    </div>
  );
}
