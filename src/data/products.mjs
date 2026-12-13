// Add a product by adding an object to this list, then run `npm run build`.
// It appears in the Products section and in the footer automatically.
//
//  theme   colour identity of the panel: 'salah', 'expense', or 'plum' (default)
//  visual  { type: 'screens', screens: [{ src, alt, width, height }] }
//          { type: 'geofence' }   (the Silent Salah illustration)
//  page    optional on-site page for the product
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

export const tools = [
  {
    name: 'Image Optimize',
    description: 'Free browser tool that resizes and compresses student photos for school registration uploads.',
    href: 'ImageOptimize/',
  },
];
