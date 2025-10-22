/**
 * Settings Panel Component
 * User preferences and app configuration
 */

'use client';

import { motion } from 'framer-motion';
import { useUserStore } from '@/lib/userStore';
import { Card } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { 
  Sun, 
  Moon, 
  Globe, 
  Bell, 
  Type, 
  Volume2, 
  Zap,
  LogOut,
} from 'lucide-react';

export const SettingsPanel = () => {
  const { profile, preferences, setPreferences, logout } = useUserStore();

  const themes = [
    { value: 'light', label: 'Light', icon: Sun },
    { value: 'dark', label: 'Dark', icon: Moon },
    { value: 'auto', label: 'Auto', icon: Globe },
  ] as const;

  const textSizes = [
    { value: 'small', label: 'Small' },
    { value: 'medium', label: 'Medium' },
    { value: 'large', label: 'Large' },
  ] as const;

  const languages = [
    { value: 'en', label: 'English' },
    { value: 'hi', label: 'हिंदी (Hindi)' },
    { value: 'hinglish', label: 'Hinglish' },
  ] as const;

  const typingSpeeds = [
    { value: 'slow', label: 'Slow' },
    { value: 'normal', label: 'Normal' },
    { value: 'fast', label: 'Fast' },
  ] as const;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Theme Settings */}
      <Card className="p-6 bg-card border-border/50">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Sun className="w-5 h-5" />
          Appearance
        </h3>
        
        <div className="space-y-4">
          <div>
            <Label className="text-sm mb-3 block">Theme</Label>
            <div className="grid grid-cols-3 gap-3">
              {themes.map(({ value, label, icon: Icon }) => (
                <button
                  key={value}
                  onClick={() => setPreferences({ theme: value })}
                  className={`
                    flex flex-col items-center gap-2 p-4 rounded-lg border-2 transition-all
                    ${preferences.theme === value
                      ? 'border-primary bg-primary/5'
                      : 'border-border hover:border-primary/50'
                    }
                  `}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-sm font-medium">{label}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <Label className="text-sm mb-3 block">Text Size</Label>
            <div className="grid grid-cols-3 gap-3">
              {textSizes.map(({ value, label }) => (
                <button
                  key={value}
                  onClick={() => setPreferences({ textSize: value })}
                  className={`
                    p-3 rounded-lg border-2 transition-all text-center
                    ${preferences.textSize === value
                      ? 'border-primary bg-primary/5'
                      : 'border-border hover:border-primary/50'
                    }
                  `}
                >
                  <span className={`font-medium ${
                    value === 'small' ? 'text-sm' :
                    value === 'large' ? 'text-lg' : 'text-base'
                  }`}>
                    {label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* Language Settings */}
      <Card className="p-6 bg-card border-border/50">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Globe className="w-5 h-5" />
          Language & Region
        </h3>
        
        <div className="space-y-3">
          {languages.map(({ value, label }) => (
            <button
              key={value}
              onClick={() => {
                // Update user profile language
                if (profile) {
                  useUserStore.getState().updateProfile({ language: value });
                }
              }}
              className={`
                w-full p-4 rounded-lg border-2 transition-all text-left
                ${profile?.language === value
                  ? 'border-primary bg-primary/5'
                  : 'border-border hover:border-primary/50'
                }
              `}
            >
              <span className="font-medium">{label}</span>
            </button>
          ))}
        </div>
      </Card>

      {/* Chat Settings */}
      <Card className="p-6 bg-card border-border/50">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Zap className="w-5 h-5" />
          Chat Experience
        </h3>
        
        <div className="space-y-4">
          <div>
            <Label className="text-sm mb-3 block">Typing Animation Speed</Label>
            <div className="grid grid-cols-3 gap-3">
              {typingSpeeds.map(({ value, label }) => (
                <button
                  key={value}
                  onClick={() => setPreferences({ typingSpeed: value })}
                  className={`
                    p-3 rounded-lg border-2 transition-all text-center
                    ${preferences.typingSpeed === value
                      ? 'border-primary bg-primary/5'
                      : 'border-border hover:border-primary/50'
                    }
                  `}
                >
                  <span className="text-sm font-medium">{label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Toggle Options */}
          <div className="space-y-3 pt-2">
            <label className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-secondary/50 cursor-pointer transition-colors">
              <div className="flex items-center gap-3">
                <Bell className="w-5 h-5" />
                <div>
                  <p className="font-medium">Notifications</p>
                  <p className="text-xs text-muted-foreground">Get notified about updates</p>
                </div>
              </div>
              <input
                type="checkbox"
                checked={preferences.notifications}
                onChange={(e) => setPreferences({ notifications: e.target.checked })}
                className="w-5 h-5 accent-primary"
              />
            </label>

            <label className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-secondary/50 cursor-pointer transition-colors">
              <div className="flex items-center gap-3">
                <Volume2 className="w-5 h-5" />
                <div>
                  <p className="font-medium">Sound Effects</p>
                  <p className="text-xs text-muted-foreground">Play sounds for actions</p>
                </div>
              </div>
              <input
                type="checkbox"
                checked={preferences.soundEnabled}
                onChange={(e) => setPreferences({ soundEnabled: e.target.checked })}
                className="w-5 h-5 accent-primary"
              />
            </label>

            <label className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-secondary/50 cursor-pointer transition-colors">
              <div className="flex items-center gap-3">
                <Volume2 className="w-5 h-5" />
                <div>
                  <p className="font-medium">Auto-play Voice</p>
                  <p className="text-xs text-muted-foreground">Automatically play voice messages</p>
                </div>
              </div>
              <input
                type="checkbox"
                checked={preferences.autoPlayVoice}
                onChange={(e) => setPreferences({ autoPlayVoice: e.target.checked })}
                className="w-5 h-5 accent-primary"
              />
            </label>
          </div>
        </div>
      </Card>

      {/* Danger Zone */}
      <Card className="p-6 bg-card border-border/50 border-destructive/20">
        <h3 className="text-lg font-semibold mb-4 text-destructive flex items-center gap-2">
          <LogOut className="w-5 h-5" />
          Account Actions
        </h3>
        
        <div className="space-y-3">
          <Button
            variant="outline"
            className="w-full border-destructive/50 text-destructive hover:bg-destructive/10"
            onClick={logout}
          >
            <LogOut className="w-4 h-4 mr-2" />
            Sign Out
          </Button>
        </div>
      </Card>
    </motion.div>
  );
};

