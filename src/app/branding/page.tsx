'use client';

import React, { useState } from 'react';
import { Sun, Moon, Copy, Check } from 'lucide-react';

export default function BrandGuide() {
  const [darkMode, setDarkMode] = useState(false);
  const [copiedColor, setCopiedColor] = useState(null);

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopiedColor(text);
    setTimeout(() => setCopiedColor(null), 2000);
  };

  const lightTheme = {
    primary: '#6366F1',
    primaryDark: '#4F46E5',
    secondary: '#EC4899',
    accent: '#8B5CF6',
    background: '#FFFFFF',
    surface: '#F9FAFB',
    text: '#111827',
    textSecondary: '#6B7280',
    border: '#E5E7EB',
    success: '#10B981',
    warning: '#F59E0B',
    error: '#EF4444',
  };

  const darkTheme = {
    primary: '#818CF8',
    primaryDark: '#6366F1',
    secondary: '#F472B6',
    accent: '#A78BFA',
    background: '#0F172A',
    surface: '#1E293B',
    text: '#F1F5F9',
    textSecondary: '#94A3B8',
    border: '#334155',
    success: '#34D399',
    warning: '#FBBF24',
    error: '#F87171',
  };

  const currentTheme = darkMode ? darkTheme : lightTheme;

  const ColorSwatch = ({ name, color }) => (
    <div className="flex flex-col">
      <div 
        className="h-24 rounded-lg cursor-pointer transition-transform hover:scale-105 relative group"
        style={{ backgroundColor: color }}
        onClick={() => copyToClipboard(color)}
      >
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          {copiedColor === color ? (
            <Check className="w-6 h-6 text-white" />
          ) : (
            <Copy className="w-6 h-6 text-white" />
          )}
        </div>
      </div>
      <div className="mt-2">
        <p className="font-semibold text-sm" style={{ color: currentTheme.text }}>{name}</p>
        <p className="text-xs font-mono" style={{ color: currentTheme.textSecondary }}>{color}</p>
      </div>
    </div>
  );

  return (
    <div 
      className="min-h-screen p-8 transition-colors duration-300"
      style={{ backgroundColor: currentTheme.background }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <div>
            <h1 className="text-4xl font-bold mb-2" style={{ color: currentTheme.text }}>
              TechConf App
            </h1>
            <p className="text-lg" style={{ color: currentTheme.textSecondary }}>
              Brand Guidelines & Design System
            </p>
          </div>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-3 rounded-full transition-all hover:scale-110"
            style={{ backgroundColor: currentTheme.surface }}
          >
            {darkMode ? (
              <Sun className="w-6 h-6" style={{ color: currentTheme.primary }} />
            ) : (
              <Moon className="w-6 h-6" style={{ color: currentTheme.primary }} />
            )}
          </button>
        </div>

        {/* Brand Overview */}
        <section className="mb-12 p-6 rounded-xl" style={{ backgroundColor: currentTheme.surface }}>
          <h2 className="text-2xl font-bold mb-4" style={{ color: currentTheme.text }}>
            Brand Overview
          </h2>
          <p className="mb-4" style={{ color: currentTheme.textSecondary }}>
            TechConf is a modern conference app designed to connect attendees, speakers, and organizers. 
            Our brand reflects innovation, accessibility, and community through vibrant colors and clean design.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            <div className="p-4 rounded-lg" style={{ backgroundColor: currentTheme.background, border: `1px solid ${currentTheme.border}` }}>
              <h3 className="font-semibold mb-2" style={{ color: currentTheme.text }}>Modern</h3>
              <p className="text-sm" style={{ color: currentTheme.textSecondary }}>Clean lines and contemporary aesthetics</p>
            </div>
            <div className="p-4 rounded-lg" style={{ backgroundColor: currentTheme.background, border: `1px solid ${currentTheme.border}` }}>
              <h3 className="font-semibold mb-2" style={{ color: currentTheme.text }}>Vibrant</h3>
              <p className="text-sm" style={{ color: currentTheme.textSecondary }}>Bold colors that energize and inspire</p>
            </div>
            <div className="p-4 rounded-lg" style={{ backgroundColor: currentTheme.background, border: `1px solid ${currentTheme.border}` }}>
              <h3 className="font-semibold mb-2" style={{ color: currentTheme.text }}>Accessible</h3>
              <p className="text-sm" style={{ color: currentTheme.textSecondary }}>WCAG compliant and user-friendly</p>
            </div>
          </div>
        </section>

        {/* Color Palette */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6" style={{ color: currentTheme.text }}>
            Color Palette
          </h2>
          
          <h3 className="text-xl font-semibold mb-4" style={{ color: currentTheme.text }}>Primary Colors</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
            <ColorSwatch name="Primary" color={currentTheme.primary} />
            <ColorSwatch name="Primary Dark" color={currentTheme.primaryDark} />
            <ColorSwatch name="Secondary" color={currentTheme.secondary} />
            <ColorSwatch name="Accent" color={currentTheme.accent} />
          </div>

          <h3 className="text-xl font-semibold mb-4" style={{ color: currentTheme.text }}>Neutral Colors</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
            <ColorSwatch name="Background" color={currentTheme.background} />
            <ColorSwatch name="Surface" color={currentTheme.surface} />
            <ColorSwatch name="Text" color={currentTheme.text} />
            <ColorSwatch name="Text Secondary" color={currentTheme.textSecondary} />
          </div>

          <h3 className="text-xl font-semibold mb-4" style={{ color: currentTheme.text }}>Semantic Colors</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <ColorSwatch name="Success" color={currentTheme.success} />
            <ColorSwatch name="Warning" color={currentTheme.warning} />
            <ColorSwatch name="Error" color={currentTheme.error} />
            <ColorSwatch name="Border" color={currentTheme.border} />
          </div>
        </section>

        {/* Typography */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6" style={{ color: currentTheme.text }}>
            Typography
          </h2>
          <div className="space-y-6 p-6 rounded-xl" style={{ backgroundColor: currentTheme.surface }}>
            <div>
              <p className="text-sm mb-2" style={{ color: currentTheme.textSecondary }}>Heading 1</p>
              <h1 className="text-5xl font-bold" style={{ color: currentTheme.text }}>The quick brown fox</h1>
            </div>
            <div>
              <p className="text-sm mb-2" style={{ color: currentTheme.textSecondary }}>Heading 2</p>
              <h2 className="text-3xl font-bold" style={{ color: currentTheme.text }}>The quick brown fox</h2>
            </div>
            <div>
              <p className="text-sm mb-2" style={{ color: currentTheme.textSecondary }}>Heading 3</p>
              <h3 className="text-xl font-semibold" style={{ color: currentTheme.text }}>The quick brown fox</h3>
            </div>
            <div>
              <p className="text-sm mb-2" style={{ color: currentTheme.textSecondary }}>Body Text</p>
              <p className="text-base" style={{ color: currentTheme.text }}>The quick brown fox jumps over the lazy dog</p>
            </div>
            <div>
              <p className="text-sm mb-2" style={{ color: currentTheme.textSecondary }}>Small Text</p>
              <p className="text-sm" style={{ color: currentTheme.textSecondary }}>The quick brown fox jumps over the lazy dog</p>
            </div>
          </div>
        </section>

        {/* Components */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6" style={{ color: currentTheme.text }}>
            UI Components
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Buttons */}
            <div className="p-6 rounded-xl" style={{ backgroundColor: currentTheme.surface }}>
              <h3 className="text-lg font-semibold mb-4" style={{ color: currentTheme.text }}>Buttons</h3>
              <div className="space-y-3">
                <button 
                  className="w-full py-3 px-6 rounded-lg font-semibold transition-all hover:opacity-90"
                  style={{ backgroundColor: currentTheme.primary, color: '#FFFFFF' }}
                >
                  Primary Button
                </button>
                <button 
                  className="w-full py-3 px-6 rounded-lg font-semibold transition-all"
                  style={{ 
                    backgroundColor: 'transparent', 
                    color: currentTheme.primary,
                    border: `2px solid ${currentTheme.primary}`
                  }}
                >
                  Secondary Button
                </button>
                <button 
                  className="w-full py-3 px-6 rounded-lg font-semibold transition-all hover:opacity-90"
                  style={{ backgroundColor: currentTheme.secondary, color: '#FFFFFF' }}
                >
                  Accent Button
                </button>
              </div>
            </div>

            {/* Cards */}
            <div className="p-6 rounded-xl" style={{ backgroundColor: currentTheme.surface }}>
              <h3 className="text-lg font-semibold mb-4" style={{ color: currentTheme.text }}>Card Example</h3>
              <div 
                className="p-4 rounded-lg"
                style={{ 
                  backgroundColor: currentTheme.background,
                  border: `1px solid ${currentTheme.border}`
                }}
              >
                <div className="flex items-center mb-3">
                  <div 
                    className="w-12 h-12 rounded-full mr-3"
                    style={{ backgroundColor: currentTheme.primary }}
                  ></div>
                  <div>
                    <h4 className="font-semibold" style={{ color: currentTheme.text }}>Session Title</h4>
                    <p className="text-sm" style={{ color: currentTheme.textSecondary }}>Speaker Name</p>
                  </div>
                </div>
                <p className="text-sm mb-3" style={{ color: currentTheme.textSecondary }}>
                  Join us for an engaging discussion about the future of technology.
                </p>
                <div className="flex gap-2">
                  <span 
                    className="px-3 py-1 rounded-full text-xs font-medium"
                    style={{ backgroundColor: currentTheme.primary + '20', color: currentTheme.primary }}
                  >
                    AI/ML
                  </span>
                  <span 
                    className="px-3 py-1 rounded-full text-xs font-medium"
                    style={{ backgroundColor: currentTheme.secondary + '20', color: currentTheme.secondary }}
                  >
                    Workshop
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Usage Guidelines */}
        <section>
          <h2 className="text-2xl font-bold mb-6" style={{ color: currentTheme.text }}>
            Usage Guidelines
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-xl" style={{ backgroundColor: currentTheme.surface }}>
              <h3 className="text-lg font-semibold mb-3" style={{ color: currentTheme.success }}>Do</h3>
              <ul className="space-y-2 text-sm" style={{ color: currentTheme.textSecondary }}>
                <li>• Use primary color for main CTAs and navigation</li>
                <li>• Maintain consistent spacing and padding</li>
                <li>• Ensure text contrast meets WCAG AA standards</li>
                <li>• Use rounded corners (8px-12px) for modern feel</li>
                <li>• Keep typography hierarchy clear and consistent</li>
              </ul>
            </div>
            <div className="p-6 rounded-xl" style={{ backgroundColor: currentTheme.surface }}>
              <h3 className="text-lg font-semibold mb-3" style={{ color: currentTheme.error }}>Don't</h3>
              <ul className="space-y-2 text-sm" style={{ color: currentTheme.textSecondary }}>
                <li>• Mix light and dark theme elements</li>
                <li>• Use more than 3 colors in a single component</li>
                <li>• Reduce brand colors opacity below 60%</li>
                <li>• Use decorative fonts for body text</li>
                <li>• Create custom colors outside the palette</li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}