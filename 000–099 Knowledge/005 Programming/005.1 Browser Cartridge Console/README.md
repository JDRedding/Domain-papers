*Browser Cartridge Console*

Domain-papers/
  000–099 Knowledge/
    005 Programming/
    
005.1 Browser Cartridge Console/

    README.md
    SPECIFICATION.md
    ARCHITECTURE.md

    console/
        index.html
        console.css
        console.js
        loader.js

    cartridges/
        hello/
            manifest.json
            index.html

        demo/
            manifest.json
            index.html

---
Architecture:
```text
X[t+1] = F(X[t], U[t])

Y[t] = O(X[t])
```

Where:
- `X[t]` = complete virtual-console state
- `U[t]` = controller or external input
- `F` = machine transition function
- `Y[t]` = observable audiovisual output
- `O` = output projection

A cartridge supplies instructions and data 
```text
C = (H, P, R, M)

H = cartridge header
P = executable program
R = program resources
M = cartridge metadata

X[0] = Load(C, X_reset)

X[t+1] = F_console(X[t], U[t], C)

Y[t] = O_console(X[t])
```
---

```text
Historical Consoles
    |
    v
Machine specifications
    |
    v
RDGA
    |
    +--> SID: Structural organization
    |
    +--> PED: Dynamic execution
    |
    +--> Q: Valid machine transitions
    |
    v
Native virtual-console
```
