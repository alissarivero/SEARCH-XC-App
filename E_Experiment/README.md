# SEARCH XC App

SEARCH XC experiment app (Cordova for iOS/Android; Electron for Windows tablets).

## iOS / Android (Cordova)

```bash
cordova run ios
# or
cordova run android
```

## Windows tablets (Electron, build from macOS)

Builds Windows app folders and zip archives on this Mac **without Wine**.

### One-time setup

```bash
cd E_Experiment
npm install
```

### Build Windows packages from this Mac

```bash
cd E_Experiment
npm run dist:win
```

Output in `dist/`:

- `SEARCH-XC-*-Windows-x64.zip` — Intel/AMD Windows tablets (most common)
- `SEARCH-XC-*-Windows-arm64.zip` — Windows-on-ARM tablets (some Surface models)

Or one arch: `npm run dist:win:x64` / `npm run dist:win:arm64`.

On the tablet: unzip → open the folder → run **`SEARCH XC.exe`**.

Windows SmartScreen may warn on unsigned builds — choose **More info → Run anyway** for lab sideloading.

### Test the same UI on this Mac

```bash
npm start
```

## Authors

* **Charley Wu** - *Experiment design and developing* - [iSearch](http://isearch.mpib-berlin.mpg.de)
* **Eric Schulz** - *Experiment design and developing* - [iSearch](http://isearch.mpib-berlin.mpg.de)
* **Federico Meini** - *Packaging as cordova app* - [iSearch](http://isearch.mpib-berlin.mpg.de)

## License

Closed source
