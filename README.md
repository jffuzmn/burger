<p align="center">
  <img src="assets/burger-dock.png" alt="Burger" width="400">
</p>

# Burger

Build a burger by dragging ingredient files onto the dock icon.

## Install

```bash
git clone https://github.com/jffuzmn/burger.git
cd burger
npm install
```

## Build & Run

```bash
npm run build
open dist/mac-arm64/Burger.app
```

## How It Works

Drag ingredient PNGs from your Desktop onto the Burger dock icon. Each file adds a layer:

`patty` `cheese` `tomato` `lettuce` `onion` `pickle` `ketchup` `mustard` `top-bun`

The file name determines the ingredient (extension doesn't matter).

Drop the top bun to complete your burger and unlock Pretty Patties mode.

Right-click the dock icon to undo or reset.

## Generate Ingredient PNGs

```bash
npm run generate-pngs
```

Saves ingredient images to your Desktop.

## Custom Art

Drop any PNG into `assets/` matching an ingredient name (e.g. `assets/patty.png`) to replace the default code-drawn version.
