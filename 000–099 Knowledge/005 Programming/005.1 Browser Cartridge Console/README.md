*Browser Cartridge Console*

Domain-papers/
  000–099 Knowledge/
    005 Programming/
    
      Browser Cartridge Console/
        README.md
        SPECIFICATION.md
        ARCHITECTURE.md
        console/
        cartridges/

---

C = (H, P, R, M)

H = cartridge header

P = executable program

R = program resources

M = cartridge metadata

X[0] = Load(C, X_reset)

X[t+1] = F_console(X[t], U[t], C)

Y[t] = O_console(X[t])
