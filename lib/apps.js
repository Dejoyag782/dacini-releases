// Every app that can be downloaded: dacini.dejoyag.space/download/<name>
const repo = 'https://github.com/Dejoyag782/dacini-releases/raw/main/';
export const APPS = {
  'dacini-studio': repo + 'windows/DaciniStudio-Setup.exe',
  'dacini-fx': repo + 'windows/DaciniFX-Setup.exe',
  'dacini-motion': repo + 'windows/DaciniMotion-Setup.exe',
  cinecore: repo + 'android/CineCore.apk',
  fxcam: repo + 'android/FXCam.apk',
  gradelab: repo + 'android/GradeLab.apk',
  warpcam: repo + 'android/WarpCam.apk',
  // Works once the release voicecloner-v1.0 exists; the homepage shows its button only then.
  voicecloner: 'https://github.com/Dejoyag782/dacini-releases/releases/download/voicecloner-v1.0/VoiceCloner.apk',
};
export const setup = (db) =>
  db.prepare('CREATE TABLE IF NOT EXISTS downloads (app TEXT NOT NULL, day TEXT NOT NULL, count INTEGER NOT NULL, PRIMARY KEY (app, day))');
