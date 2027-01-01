# itch.io: Free Game Assets
- **DDC:** 794.83 — Electronic Game Design and Production
- **Website:** https://itch.io/game-assets/free
- **License:** Creator-specific; varies by asset.

itch.io is an independent digital distribution platform hosting free and paid games, creative resources, and downloadable game-development assets. itch.io supports independent game development by connecting creators with accessible digital assets and distribution tools. Its Free Game Assets section provides community-published graphics, models, animations, audio, and development resources for independent game creators.

**Principle:** Community-driven game resources with creator-controlled distribution and licensing.

## Asset Types
- **2D Graphics:** Sprites, tilesets, backgrounds, and pixel art.
- **3D Models:** Characters, props, environments, and meshes.
- **Textures:** Surface images and material maps.
- **Animations:** Sprite sequences, skeletal animation, and motion assets.
- **Audio:** Music, sound effects, and ambient recordings.
- **UI Assets:** Icons, menus, buttons, and interface graphics.
- **Development Resources:** Shaders, templates, and engine-specific assets.

## Core Fundamentals
- **Sprite:** 2D image representing a game element.
- **Tileset:** Reusable collection of graphical tiles.
- **Mesh:** Geometric structure of vertices, edges, and faces.
- **Texture:** Image or data mapped onto a digital surface.
- **Animation:** Time-dependent sequence of visual states.
- **Shader:** Program defining graphics rendering behavior.
- **PBR:** Physically Based Rendering.
- **License:** Conditions governing asset use, modification, and redistribution.

## Types and Variables
- `W,H`: Image dimensions [pixels].
- `x,y`: Pixel coordinates [pixels].
- `u,v`: Texture coordinates [dimensionless].
- `V`: Mesh vertex set.
- `F`: Mesh face set.
- `n`: Animation frame count.
- `f`: Animation frame rate [frames/s].
- `T`: Duration [s].
- `N`: Audio sample count.
- `fs`: Audio sample rate [Hz].

## Fundamental Relations
Animation duration:

$$
T=\frac{n}{f}
$$

Audio duration:

$$
T=\frac{N}{f_s}
$$

Normalized texture coordinates:

$$
u=\frac{x}{W},\qquad v=\frac{y}{H}
$$

## Access and Licensing
- **Free Downloads:** Available for selected assets.
- **Paid Assets:** Also available through the marketplace.
- **Donations:** Supported through pay-what-you-want pricing.
- **Commercial Use:** Depends on the individual asset license.
- **Attribution:** May be required.
- **Modification:** Depends on the license.
- **Redistribution:** Depends on the license.
- **CC0:** Available for some assets, but not universal.
- **Free ≠ Public Domain:** Download price does not determine copyright permissions.

## Workflow
1. Browse free game assets.
2. Filter by category, engine, style, or format.
3. Review the creator's license and usage conditions.
4. Download the selected asset.
5. Import into a compatible game engine.
6. Adapt and integrate the asset.
7. Preserve required attribution and license notices.
