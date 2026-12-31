// Add a product by adding an object to this list, then run `npm run build`.
// It appears in the Products section and in the footer automatically.
//
//  theme   colour identity of the panel: 'salah', 'expense', 'mangwao', or 'plum' (default)
//  visual  { type: 'screens', screens: [{ src, alt, width, height }] }
//          { type: 'geofence' }   (the Silent Salah illustration)
//  page    optional on-site page for the product
//  website optional separate website for the product
//  soon    text shown in place of the store button until `store` is set
//  more    optional [label, url] links to companion apps
export const products = [
  {
    slug: 'silent-salah',
    name: 'Silent Salah',
    platform: 'Android',
    theme: 'salah',
    icon: 'assets/img/products/salah-icon.png',
    tagline: 'Your phone knows when you are in the mosque.',
    description:
      'Silent Salah silences your phone when you enter a mosque and restores your sound when you leave, so you never have to remember.',
    features: [
      ['Automatic silent mode', 'Detects mosque entry by location and mutes the phone.'],
      ['Sound restore', 'Returns your previous sound profile on the way out.'],
      ['Qibla compass', 'Find the direction of the Kaaba from wherever you are.'],
      ['Prayer times & Azan', 'Location-based timings with notifications and playback.'],
    ],
    store: 'https://play.google.com/store/apps/details?id=com.bitsyncr.silentsalah',
    page: 'silent-salah/',
    privacy: 'silent-salah/privacy.html',
    visual: { type: 'geofence' },
  },
  {
    slug: 'expense-tracker',
    name: 'Expense Tracker',
    platform: 'Android',
    theme: 'expense',
    icon: 'assets/img/products/expense-icon.png',
    tagline: 'Know where your money goes.',
    description:
      'A simple, practical money manager. Log income and expenses in seconds, set monthly budgets and see spending by category.',
    features: [
      ['Income & expenses', 'Amount, date, category and an optional receipt photo.'],
      ['Monthly budgets', 'Overall and per-category limits with progress bars.'],
      ['Works offline', 'Add entries without internet; they sync later.'],
      ['Private by design', 'No ads, biometric app lock, in-app account deletion.'],
    ],
    store: 'https://play.google.com/store/apps/details?id=com.bitsyncr.expensetracker',
    privacy: 'https://expense-tacking.web.app/privacy.html',
    visual: {
      type: 'screens',
      screens: [
        { src: 'assets/img/products/expense-home.jpg', alt: 'Expense Tracker home screen with monthly budget progress', width: 640, height: 1186 },
        { src: 'assets/img/products/expense-add.jpg', alt: 'Expense Tracker add transaction screen', width: 640, height: 1304 },
      ],
    },
  },
  {
    slug: 'mangwao',
    name: 'Mangwao',
    platform: 'Android',
    theme: 'mangwao',
    icon: 'assets/img/products/mangwao-icon.png',
    tagline: 'Jo chahiye, mangwao.',
    description:
      'A food delivery service: customers order from nearby restaurants and pay cash on delivery, restaurants run their orders from a phone, and riders bring the food to the door.',
    features: [
      ['Order & track', 'Browse menus, add notes to dishes and follow your rider on a live map.'],
      ['For restaurants', 'Mangwao Store takes new orders and manages the menu and opening hours.'],
      ['For riders', 'Mangwao Rider shows pick-up, drop-off, directions and earnings.'],
      ['Your own brand', 'A branded app with a restaurant’s own name, logo and colours.'],
    ],
    store: 'https://play.google.com/store/apps/details?id=com.arslanriaz.food_delivery',
    website: 'https://food-delivery-app-ar26.web.app/',
    more: [
      ['Mangwao Store', 'https://play.google.com/store/apps/details?id=com.arslanriaz.food_store'],
      ['Mangwao Rider', 'https://play.google.com/store/apps/details?id=com.arslanriaz.food_rider'],
    ],
    privacy: 'https://food-delivery-app-ar26.web.app/privacy',
    visual: {
      type: 'screens',
      screens: [
        { src: 'assets/img/products/mangwao-home.webp', alt: 'Mangwao home screen listing nearby restaurants', width: 540, height: 1170 },
        { src: 'assets/img/products/mangwao-tracking.webp', alt: 'Mangwao order tracking screen showing the rider on the way', width: 540, height: 1170 },
      ],
    },
  },
  {
    slug: 'geomimic',
    name: 'GeoMimic',
    platform: 'Android',
    theme: 'geomimic',
    icon: 'assets/img/products/geomimic-icon.png',
    tagline: 'Put your phone anywhere on the map.',
    description:
      'A mock location tool for developers, testers and anyone who prefers not to give their real position to every app. Pick a point on the map, press Start, and your phone reports that position until you stop.',
    features: [
      ['Pick any place', 'Tap the map, search for a place or type coordinates.'],
      ['Floating joystick', 'Move the position from on top of other apps, at walking to driving speed.'],
      ['Widget & notification', 'Start from the home screen and stop from the notification.'],
      ['Saved places', 'Keep favourites, and import or export them as GPX files.'],
    ],
    // Not on Google Play yet. When it is live, replace `soon` with
    // store: 'https://play.google.com/store/apps/details?id=com.bitsyncr.geomimic'
    soon: 'Coming soon to Google Play',
    page: 'geomimic/',
    privacy: 'geomimic/privacy.html',
    visual: {
      type: 'screens',
      screens: [
        { src: 'assets/img/products/geomimic-map.webp', alt: 'GeoMimic map screen with a chosen point', width: 540, height: 960 },
        { src: 'assets/img/products/geomimic-joystick.webp', alt: 'GeoMimic floating joystick over the map', width: 540, height: 960 },
      ],
    },
  },
];

// Apps published by other companies that we have engineered for. They are shown
// apart from our own products and always name the publisher.
export const contributions = [
  {
    slug: 'smart-solar',
    name: 'Smart Solar',
    publisher: 'Mate Developers and Sheraz Aslam',
    platform: 'Android & iOS',
    theme: 'solar',
    icon: 'assets/img/products/solar-icon.png',
    tagline: 'Your solar inverter, readable from anywhere.',
    description:
      'An app for monitoring and controlling solar inverters over Wi-Fi and the cloud, built with Flutter and Firebase. It works with Smart Solar monitoring devices.',
    note: "BitSyncr's founder is a principal developer of the Android app and built the iOS app.",
    features: [
      ['Live readings', 'Solar, battery, grid and load values as they change.'],
      ['History & statistics', 'Charts from the last minutes to monthly energy use.'],
      ['Inverter control', 'Change supported settings and operating modes remotely.'],
      ['Timers & alerts', 'Scheduled actions and notifications for important events.'],
    ],
    store: 'https://play.google.com/store/apps/details?id=com.matedevelopers.smartsolar',
    appStore: 'https://apps.apple.com/pk/app/smart-solar/id6742374869',
    stat: '100K+ downloads on Google Play',
  },
];
