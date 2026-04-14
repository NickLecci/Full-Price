# Multilingual Support Implementation Guide

## Overview

The Full Price landing page now supports **6 languages**:
- English (en)
- Italian (it)
- German (de)
- Spanish (es)
- Japanese (ja)
- Portuguese (pt)

## Architecture

### Custom Translation System

Instead of using next-intl with its config file requirements, we've implemented a lightweight custom translation system:

1. **TranslationContext** (`lib/TranslationContext.tsx`) - React Context providing translations to components
2. **Middleware** (`middleware.ts`) - Custom locale routing without next-intl dependencies
3. **Translation Files** (`messages/*.json`) - JSON files for each language with all UI text

### How It Works

```
URL: /it  →  middleware →  app/[locale]/layout.tsx →  TranslationProvider →  useTranslations hook
```

1. User visits `/it` (or any locale)
2. Middleware validates locale and passes it through
3. `app/[locale]/layout.tsx` loads the appropriate language JSON file
4. `TranslationProvider` wraps the page with translations in context
5. Components use `useTranslations()` hook to access translated text

## Usage in Components

### Basic Pattern

```typescript
'use client';

import { useTranslations } from '@/lib/TranslationContext';

export default function MyComponent() {
  const { t } = useTranslations();
  
  return (
    <div>
      <h1>{t('section.title')}</h1>
      <p>{t('section.subtitle')}</p>
    </div>
  );
}
```

### Translation Key Format

Keys use dot notation for nested objects:
- `navbar.services` → accesses `navbar.services` from the JSON file
- `hero.tagline` → accesses `hero.tagline` from the JSON file

## Completed Translations

### Components with Full Translation Integration ✅
- **HeroTitle** - Main hero section titles and CTA
- **Navbar** - Navigation labels and Get Started button
- **ComparisonBar** - Comparison section labels and message
- **Hero** - Section header, description, stats labels, CTA buttons
- **Services** - Section header, all service titles and descriptions
- **About** - Company story, values section
- **CTA** - Call-to-action section title, subtitle, description, button text
- **Footer** - Service and company link labels, description text

### Components with Translation Files Ready ✅
All 6 language JSON files have complete translations for:
- navbar (with missing keys added: process, results, getStarted)
- hero (all hero section content including stats)
- comparisonBar
- services
- about (including values array)
- process
- videos
- cta
- footer

## Remaining Work

### Components Still Needing Translation Integration

The following components have translation imports added but need full integration:

1. **Process.tsx** - Process steps and descriptions (import added)
2. **Results.tsx** - Results section content (import added)
3. **VideoCarousel.tsx** - Video titles and navigation
4. **Stats.tsx** - Statistics labels
5. **WorldMap.tsx** - Map section header
6. **Ticker.tsx** - If it has any text content

### For Process and Results
The imports have been added. The next step is:
1. Add `const { t } = useTranslations();` to the component
2. Replace hardcoded strings with `t('process.xxx')` or `t('results.xxx')`
3. All translation keys are already present in the message files

### How to Update a Component

1. **Import the hook at the top:**
   ```typescript
   import { useTranslations } from '@/lib/TranslationContext';
   ```

2. **Call the hook in the component:**
   ```typescript
   const { t } = useTranslations();
   ```

3. **Replace hardcoded strings:**
   ```typescript
   // Before
   <h2>Revenue Intelligence</h2>
   
   // After
   <h2>{t('services.title')}</h2>
   ```

4. **Verify translation keys exist** in all 6 language files in `messages/`

## Testing Translations

### Development
```bash
npm run dev
# Visit http://localhost:3004/en (English)
# Visit http://localhost:3004/it (Italian)
# Visit http://localhost:3004/de (German)
# etc.
```

### Production Build
```bash
npm run build
# All 6 locales are pre-rendered as static HTML
```

## Translation File Structure

Example from `messages/en.json`:
```json
{
  "navbar": {
    "services": "Services",
    "about": "About",
    "process": "How It Works",
    "results": "Results",
    "getStarted": "Get Started"
  },
  "hero": {
    "title": "Non-Hotel Revenue Management · Since 2017",
    "tagline": "The trusted partner that turns rates into revenue — at scale.",
    "cta": "Discover More ↓"
  },
  "services": {
    "title": "Revenue Intelligence",
    "revenuePlan": {
      "title": "Revenue Plan",
      "description": "..."
    }
  }
  // ... more sections
}
```

All 6 language files follow the same structure for easy maintenance.

## Benefits of Custom System

✅ No external config file requirements (no next-intl config issues)
✅ Full control over locale routing
✅ Lightweight and simple to understand
✅ Easy to add more languages by adding new JSON file
✅ Type-safe with TypeScript
✅ Works perfectly with Next.js App Router

## Adding a New Language

1. Create `messages/[lang-code].json` with translations
2. Add language code to `i18n.config.ts` locales array
3. That's it! Middleware and routing automatically support it

## Language Selector

The `LanguageSelector` component in the navbar uses flag emojis:
- 🇬🇧 English
- 🇮🇹 Italian
- 🇩🇪 German
- 🇪🇸 Spanish
- 🇯🇵 Japanese
- 🇵🇹 Portuguese

Users can click flags to switch languages, which updates the URL and context.
