# Free-pixel-ui-godot-rpgmaker
- 794.815 — Computer games

100 free pixel-art icons for RPG Maker MV/MZ, distributed as a standard `IconSet.png` with a CSV index and asset licences.

```text
- Creator: Seo Gyeongmin (서경민), Hardcoal Games / ReSeorch.AI
- Repository: https://github.com/DLAte-1201/free-pixel-ui-godot-rpgmaker
- Release: v1.6.0
- Licence: CC BY 4.0
- Attribution: "Pixel UI by Gyeongmin Seo (Hardcoal Games), CC BY 4.0"
- Creation: Original Python drawing scripts developed with AI assistance
- Commercial use, modification and redistribution: Permitted with attribution
- Compatibility: RPG Maker MV tested; MZ requires grid verification
```

[Download 100 icons](https://github.com/DLAte-1201/free-pixel-ui-godot-rpgmaker/releases/download/v1.6.0/100-free-rpg-maker-icons.zip) | [Browse icons](ICONS.md) | [PDF guide](pixel-icon-guide.pdf) | [Window skins](RPG-MAKER.md)

Languages: [Deutsch](ICONSET.de.md) | [Español](ICONSET.es.md) | [Bahasa Indonesia](ICONSET.id.md) | [日本語](ICONSET.ja.md) | [Português](ICONSET.pt-BR.md) | [ไทย](ICONSET.th.md) | [简体中文](ICONSET.zh-Hans.md)

## Types and Variables
| Symbol | Type | Definition |
|---|---|---|
| `IconSet.png` | PNG image | RPG Maker icon atlas |
| `icon` | PNG image | Individual pixel-art asset |
| `ID` | Integer | Zero-based icon slot index |
| `ID_old` | Integer | Slot index on the source sheet |
| `ID_new` | Integer | Slot index after merging |
| `N` | Integer | Number of icon slots |
| `C` | Integer | Columns per sheet; `C=16` |
| `W` | Pixels | Sheet width; `W=512` |
| `S` | Pixels | Cell width and height; `S=32` |
| `R` | Integer | Number of sheet rows |
| `H` | Pixels | Sheet height; `H=32R` |
| `R_base` | Integer | Existing sheet row count |
| `k` | Integer | Source slot index within an appended sheet |
| `x,y` | Pixels | Top-left coordinates of an icon |
| `ids.csv` | CSV | Source-to-output ID mapping |
| `ids.json` | JSON | Mapping and input/output hashes |
| `join_icons.py` | Python script | Local icon merging utility |
| `--base` | CLI argument | Existing sheet to preserve |
| `--new` | CLI flag | Create a new sheet |
| `--out` | CLI argument | New output directory |
| `--dry-run` | CLI flag | Produce JSON without writing files |

## Sheet Geometry
Standard layout: 16 columns, 32×32-pixel cells, 512-pixel width.

```text
          Columns 0..15
        +----------------+
Row 0   | 0  1  2 ... 15 |
Row 1   |16 17 18 ... 31 |
Row 2   |32 33 34 ... 47 |
        |      ...       |
Row R-1 | ...            |
        +----------------+
```

Fundamental equations:

```text
W = C*S = 16*32 = 512 px
H = R*S = 32R px
N = C*R = 16R
ID = 16*row + column
row = floor(ID/16)
column = ID mod 16
x = 32*(ID mod 16)
y = 32*floor(ID/16)
R_max = 8192/32 = 256
N_max = 16*256 = 4096
```

Constraints:
- Slot 0 is blank in the free sheet.
- IDs 1–100 contain 100 distinct icons.
- Maximum output height: 8192 pixels.
- Source icons may be 16×16 or 32×32 pixels.
- 16×16 icons are scaled to 32×32 using nearest-neighbor sampling.
- Custom grids require a different layout.

## Find and Export Icons
- [Interactive icon search](https://agents.reseorch-ai.com/pixel-hotbar#23,14,17,15,22,24)
- [Individual PNGs](ICONS.md)
- [Numbered PDF guide](https://raw.githubusercontent.com/DLAte-1201/free-pixel-ui-godot-rpgmaker/main/pixel-icon-guide.pdf)
- [Offline picker](HOTBAR.md#make-your-own-bar)

Example: ID 23 identifies the tall ship.

The interactive picker supports searching by name or sheet ID. Its Godot export includes selected PNGs and licences. The PDF links individual original PNGs and their licences.

JSON search examples:
- [Food icons](https://agents.reseorch-ai.com/api/products?q=food%20icons&max_usd=0)
- [Mexican sugar skull](https://agents.reseorch-ai.com/api/products?q=Mexican%20sugar%20skull&max_usd=0)
- [Icon 32](https://agents.reseorch-ai.com/api/products?q=icon%2032&max_usd=0)

Each `icon_matches` result includes the original PNG URL, file size, checksum, licence and standalone sheet ID.

## Installation
Requirements:
- Python >=3.10
- Pillow >=9.1
- Standard RPG Maker icon grid

Install dependency:

```sh
python -m pip install "Pillow>=9.1"
```

### New Project
1. Back up `img/system/IconSet.png`.
2. Extract the free ZIP.
3. Copy its `IconSet.png` into `img/system/`.
4. Restart playtest.

No merging tool is required.

### Existing Project
Preserve existing IDs by appending icons below the current sheet.

[Download join_icons.py](https://raw.githubusercontent.com/DLAte-1201/free-pixel-ui-godot-rpgmaker/main/join_icons.py)

```sh
python join_icons.py --base "My Game/img/system/IconSet.png" 100-free-rpg-maker-icons.zip --out merged
```

The tool creates a separate output directory without modifying the project.

## Merge Fundamentals
For an existing sheet with `R_base` rows:

```text
N_base = 16*R_base
ID_new = N_base + k
```

Here `k` is the incoming sheet's zero-based slot index, including any blank padding slots. Empty cells do not receive mapping entries.

Example: 20-row base and two 12-icon samples.

```text
R_base = 20
N_base = 16*20 = 320

Existing IDs: 0..319
Sample 1:     320..331
Sample 2:     332..343
Total:        344 slots
```

Merge command:

```sh
python join_icons.py --base "My Game/img/system/IconSet.png" wafu-teahouse-ui-free-sample.zip age-of-sail-pixel-ui-free-sample.zip --out combined
```

Workflow:
1. Read `combined/ids.csv` for source number, filename and new ID.
2. Back up the original sheet outside the project.
3. Test the combined sheet in a copy of the game's `img/system` directory.
4. Restart playtest.
5. Verify an existing item and assign a new ID to a test item.

## Free Sample Packs
Six ZIPs provide 12 icons each.

- [Wafu Teahouse](https://github.com/DLAte-1201/free-pixel-ui-godot-rpgmaker/releases/download/v1.6.0/wafu-teahouse-ui-free-sample.zip)
- [Age of Sail](https://github.com/DLAte-1201/free-pixel-ui-godot-rpgmaker/releases/download/v1.6.0/age-of-sail-pixel-ui-free-sample.zip)
- [China Festival](https://github.com/DLAte-1201/free-pixel-ui-godot-rpgmaker/releases/download/v1.6.0/china-festival-pixel-ui-free-sample.zip)
- [Thai Night Market](https://github.com/DLAte-1201/free-pixel-ui-godot-rpgmaker/releases/download/v1.6.0/thai-night-market-ui-free-sample.zip)
- [Pasar Malam](https://github.com/DLAte-1201/free-pixel-ui-godot-rpgmaker/releases/download/v1.6.0/indonesia-pasar-malam-ui-free-sample.zip)
- [Día de Muertos](https://github.com/DLAte-1201/free-pixel-ui-godot-rpgmaker/releases/download/v1.6.0/dia-de-muertos-pixel-ui-free-sample.zip)

Create a new sheet with the Wafu sample:

```sh
python join_icons.py --new wafu-teahouse-ui-free-sample.zip --out teahouse
```

Output: `teahouse/IconSet.png`, with blank slot 0 and icons at IDs 1–12.

Use `--new` for trials or empty projects and `--base` for existing projects.

## Full Retro Pixel Icon Set
- [Gumroad: 48 designs, Fantasy and Amber, $2](https://reseorchai.gumroad.com/l/maker-iconset-48?utm_source=github&utm_medium=guide&utm_campaign=iconset)
- [BOOTH: ¥250](https://booth.pm/ja/items/9376250)
- Fantasy: Use the supplied ZIP.
- Amber: Use extracted `IconSet_amber.png`.
- Both variants may be supplied together.
- Free IDs 85–100 reproduce 16 Amber icons in a different order.

Example:

```sh
python join_icons.py --base "My Game/img/system/IconSet.png" maker-iconset-48.zip --out retro
```

A full sheet retains its padding. With a 20-row base, its first design appears at ID 321 because source slot 0 is empty.

### Shared Free/Amber ID Mapping
| Free ID | Amber ID | Icon |
|---:|---:|---|
| 85 | 48 | arrow_down |
| 86 | 45 | arrow_left |
| 87 | 46 | arrow_right |
| 88 | 47 | arrow_up |
| 89 | 21 | bag |
| 90 | 16 | bomb |
| 91 | 20 | book |
| 92 | 3 | bow |
| 93 | 34 | chat |
| 94 | 41 | check |
| 95 | 8 | chest |
| 96 | 36 | clock |
| 97 | 9 | coin |
| 98 | 18 | compass |
| 99 | 42 | cross |
| 100 | 37 | flag |

These are standalone sheet IDs, not post-merge IDs.

## Automation and File Handling
Accepted inputs:
- ZIP containing one `IconSet.png`
- ZIP containing PNGs in `sprites/icons/` when no sheet exists
- Folder of individual 16×16 or 32×32 PNGs
- Individual PNG sheet

Rules:
- Loose icons load in filename order.
- Unpack outer bundles before merging.
- Select a single sheet directly when a ZIP contains multiple sheets.
- Each output destination must be new.
- Re-run from the original base to change a selection.
- Identical whole inputs are detected within a single run.
- Previously merged sheets are not searched for duplicate icons.
- Source numbers start at 1.
- Empty cells have no mapping entries.

Dry run:

```sh
python join_icons.py --base "My Game/img/system/IconSet.png" 100-free-rpg-maker-icons.zip --dry-run
```

A dry run emits JSON to stdout without creating files. Normal execution saves `ids.json`, including base and output hashes.

## Testing and Compatibility
RPG Maker MV:
- Original-pixel drawing tested for 64 existing slots and all 100 new icons.
- Separate merge test covered 386 additions from mixed packs.

RPG Maker MZ:
- Verify that `IconSet.png` uses the specified 16-column, 32×32 grid.
- Runtime testing was performed on MV only.
- [MZ system-image documentation](https://rpgmakerofficial.com/product/MZ_help-en/01_11_01.html)

## Licensing and Distribution
- Free art: CC BY 4.0.
- Credit: "Pixel UI by Gyeongmin Seo (Hardcoal Games), CC BY 4.0".
- Preserve the original licence of every merged asset.
- Commercial use is permitted according to each asset's licence.
- Do not publish merged sheets containing restricted assets in public repositories.
- Keep licences alongside distributed assets.

## External Articles
- https://github.com/DLAte-1201/free-pixel-ui-godot-rpgmaker
- [Creator demonstration](https://www.youtube.com/watch?v=vmly34p7kMA&t=42s)
