/* config.js — deployment-wide defaults for this ChordBook instance.
   Edit this before hosting a public/shared copy so every visitor gets your
   proxy automatically, with no Settings step required on their end.
   Leave defaultProxyUrl empty ('') for a private, personal instance where
   each person connects their own Dropbox account instead. */

window.CHORDBOOK_CONFIG = {
  defaultProxyUrl: 'https://chordbook-proxy.donnie-macneil.workers.dev', // e.g. 'https://chordbook-proxy.yourname.workers.dev'

  // Dropbox App Key (from the App Console → Settings). Not a secret — it only
  // identifies the app; sign-in still needs your Dropbox password. Set here so
  // "Sign in to edit" works on any device without pasting the key in Settings.
  defaultAppKey: 'ofqstfh74j5wuk6',
};
