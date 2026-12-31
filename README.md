# Dacini releases

Downloads for the Dacini video apps.

## Windows

| App | Version | What it does | Needs | Download |
| --- | --- | --- | --- | --- |
| Dacini Studio | 0.1.0 | Multitrack video editor | 64-bit Windows | [DaciniStudio-Setup.exe](https://github.com/Dejoyag782/dacini-releases/raw/main/windows/DaciniStudio-Setup.exe) |
| Dacini FX | 0.10.0 | 3D animation and video compositing | 64-bit Windows, a graphics card with DirectX 12 or Vulkan | [DaciniFX-Setup.exe](https://github.com/Dejoyag782/dacini-releases/raw/main/windows/DaciniFX-Setup.exe) |
| Dacini Motion | 0.9.0 | Same-day edits: rough cuts to the beat, updated as footage arrives | 64-bit Windows 10 or 11 | [DaciniMotion-Setup.exe](https://github.com/Dejoyag782/dacini-releases/raw/main/windows/DaciniMotion-Setup.exe) |

These are early builds. They have been started with Wine on Linux, but not yet tested on a Windows computer.

The installers are not signed, so Windows may show a warning before they start. All three apps use FFmpeg, a separate program, to read and write video. The installers of Dacini Studio and Dacini FX offer to get it with winget; to add it later, run `winget install Gyan.FFmpeg`. Dacini Motion can download it on its Settings page.

## Android

| App | Version | What it does | Needs | Download |
| --- | --- | --- | --- | --- |
| CineCore | 1.3 | Video camera with manual controls and log profiles | Android 8+ | [CineCore.apk](https://github.com/Dejoyag782/dacini-releases/raw/main/android/CineCore.apk) |
| FXCam | 1.0 | Visual effects camera | Android 8+ | [FXCam.apk](https://github.com/Dejoyag782/dacini-releases/raw/main/android/FXCam.apk) |
| GradeLab | 1.2 | Color grading for photos and video | Android 8+ | [GradeLab.apk](https://github.com/Dejoyag782/dacini-releases/raw/main/android/GradeLab.apk) |
| WarpCam | 1.4 | Camera with warp effects | Android 8+ | [WarpCam.apk](https://github.com/Dejoyag782/dacini-releases/raw/main/android/WarpCam.apk) |

VoiceCloner is not available here yet.

### Install an APK

Open the download link on your phone, then open the file. If Android asks, allow your browser to install apps, then tap Install.

## Checksums

[Windows](windows/SHA256SUMS.txt) and [Android](android/SHA256SUMS.txt)
