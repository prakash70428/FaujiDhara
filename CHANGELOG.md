# Changelog

Every release that goes to the Play Store gets an entry here.
Format: [Keep a Changelog](https://keepachangelog.com/), versions: [SemVer](https://semver.org/).

- **MAJOR** (2.0.0): big change that breaks something users relied on
- **MINOR** (1.1.0): new feature (login, feed, listings)
- **PATCH** (1.0.1): bug fix only

The Android `versionCode` (build number) is managed by EAS and goes up by itself on every
production build; only `version` in `app.json` is changed by hand.

## [Unreleased]

### Added

- Dark theme. Choose System, Light or Dark in Profile, or tap the sun/moon in any header;
  the choice is saved on the phone. The 3D scene follows the theme too
- The language switch and theme toggle are now in the header of every tab (Feed, Farm,
  Crops, Profile), not only the Crop Calendar

- State and plant pages, the 3D card, About, error and not-found screens are now in all three
  languages. All 183 plants have a Hindi (Devanagari) name; months show in full in Hindi.
  Plant care details (harvest, soil, tips, companion reasons) are still Hinglish only

### Added

- Three app languages: Hinglish (default), English and Hindi (Devanagari). Switch from the
  `Hing | EN | हिं` pill on the Crop Calendar or the language card in Profile; the choice is
  saved on the phone. Tabs, Crop Calendar, all 36 states/UTs (name, region, tagline),
  coming-soon screens and Profile are translated. State search works in every language

### Changed

- Bottom tab bar is back with all four tabs: Feed, Khet, Fasal, Profile. The app opens on
  Fasal. Feed and Khet show what is coming; Profile shows a guest card with About,
  privacy policy and contact until login ships

### Fixed

- App no longer closes when the 3D view fails on a phone; a fallback card with the
  technical reason is shown instead (Android, tomato/cucumber report)

### Built, switched off for v1.0 (feature flags)

- Phone OTP login, onboarding and profile (Supabase)

## [1.0.0] - first closed test

### Added

- Fasal Calendar: Rabi / Kharif / Zaid guide, 28 states and 8 UTs with vegetables, fruits,
  flowers and spices
- Plant detail page: sowing months, care facts, companion plants, expert tip
- 3D plant card drawn to real scale (feet): height, spread, root depth and root spread,
  soil X-ray, 5.5 ft human for scale, growth stages, works on phone, tablet and laptop
- Works fully offline, collects no personal data
