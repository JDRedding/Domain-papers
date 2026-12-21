/* 
PLATE XIX - Monstrous Moonshine &
The Triadic Converse Reconstruction

Classification: 512.7
Subject: Number Theory, Monstrous Moonshine
Cross-reference: 511.3 Mathematical Logic
Artifact: Mathematical Visualization

Originally submitted by Mike Dupont
@jmikedupont2

Field	Classification
Primary	512.7: Number theory, Monstrous Moonshine
Secondary	511.3: Mathematical logic and relational reconstruction
Additional subject	Semiotics, sign-object-interpretant relations
Artifact type	JavaScript-based mathematical visualization
*/
scene 960x540 fps 30 duration 40
background #060912
view x -2.6..2.6 y -2..2

script {
  return (function (hs) {
    var S = (hs.width && hs.width > 0) ? hs.width / 960 : 1;
    var W = 960, H = 540;
    var PW = 760, PH = 920;
    var K = Math.min(W/PW, H/PH); // 0.587
    var OX = (W - PW*K)/2;
    var OY = (H - PH*K)/2;
    var sx = K * S, sy = K * S;
    var X = function(x) { return (OX + x*K) * S; };
    var Y = function(y) { return (OY + y*K) * S; };
    var out = [];

    var HC = String.fromCharCode(35);
    var C = function (h) { return HC + h; };
    var INK = C("1E1D1B"), MUTED = C("5C5852"), WOOD = C("C99A6B"), WOOD_DARK = C("8F653E"), BORDER = C("9E9586"), CARD = C("FAF6EE"), PARCH = C("F5EFE2");

    var tx = function(s, x, y, col, z, al) {
      z = z || 12;
      var xx = x;
      if (al === "c") xx -= String(s).length * z * 0.59 / 2;
      if (al === "r") xx -= String(s).length * z * 0.59;
      out.push(hs.text(String(s), X(xx), Y(y), {fill: col, size: Math.max(6, z * sy)}));
    };
    var ln = function(x1, y1, x2, y2, col, w) {
      out.push(hs.line(X(x1), Y(y1), X(x2), Y(y2), {stroke: col, width: Math.max(1, (w||1) * sx)}));
    };
    var rc = function(x, y, w, h, col) {
      out.push(hs.rect(X(x), Y(y), Math.max(1, w * sx), Math.max(1, h * sy), {fill: col}));
    };

    var drawPanel = function(x, y, w, h, title, fill, stroke, lineWidth) {
      fill = fill || CARD;
      stroke = stroke || INK;
      lineWidth = lineWidth || 1.5;
      rc(x, y, w, h, fill);
      ln(x, y, x+w, y, stroke, lineWidth);
      ln(x+w, y, x+w, y+h, stroke, lineWidth);
      ln(x+w, y+h, x, y+h, stroke, lineWidth);
      ln(x, y+h, x, y, stroke, lineWidth);
      if (title) {
        var barH = 22;
        rc(x, y, w, barH, C("EDE5D5"));
        ln(x, y, x+w, y, stroke, 1.2);
        ln(x, y+barH, x+w, y+barH, stroke, 1.2);
        ln(x, y, x, y+barH, stroke, 1.2);
        ln(x+w, y, x+w, y+barH, stroke, 1.2);
        tx(title, x + w/2, y + barH/2, INK, 11, "c");
      }
    };

    var arrow = function(x1, y1, x2, y2) {
      ln(x1, y1, x2, y2, INK, 1.4);
      var angle = Math.atan2(y2 - y1, x2 - x1);
      var headLen = 7;
      var hx1 = x2 - headLen * Math.cos(angle - Math.PI/6);
      var hy1 = y2 - headLen * Math.sin(angle - Math.PI/6);
      var hx2 = x2 - headLen * Math.cos(angle + Math.PI/6);
      var hy2 = y2 - headLen * Math.sin(angle + Math.PI/6);
      ln(x2, y2, hx1, hy1, INK, 1.4);
      ln(x2, y2, hx2, hy2, INK, 1.4);
    };

    // Layer 0: Paper and Border
    rc(0, 0, PW, PH, PARCH);
    ln(18, 26, PW-18, 26, INK, 2);
    ln(PW-18, 26, PW-18, PH-18, INK, 2);
    ln(PW-18, PH-18, 18, PH-18, INK, 2);
    ln(18, PH-18, 18, 26, INK, 2);
    ln(24, 32, PW-24, 32, INK, 1);
    ln(PW-24, 32, PW-24, PH-32, INK, 1);
    ln(PW-24, PH-32, 24, PH-32, INK, 1);
    ln(24, PH-32, 24, 32, INK, 1);
    ln(44, 52, PW-44, 52, INK, 1);
    ln(PW-44, 52, PW-44, PH-52, INK, 1);
    ln(PW-44, PH-52, 44, PH-52, INK, 1);
    ln(44, PH-52, 44, 52, INK, 1);

    var step = 20;
    for (var x = 44; x < PW - 44; x += step) {
      ln(x, 32, x+step, 32, BORDER, 1);
      ln(x+step, 32, x+step, 52, BORDER, 1);
      ln(x+step, 52, x, 52, BORDER, 1);
      ln(x, 52, x, 32, BORDER, 1);
      ln(x + step/2, 34, x + step - 2, 42, BORDER, 1);
      ln(x + step - 2, 42, x + step/2, 50, BORDER, 1);
      ln(x + step/2, 50, x + 2, 42, BORDER, 1);
      ln(x + 2, 42, x + step/2, 34, BORDER, 1);
      ln(x, PH-52, x+step, PH-52, BORDER, 1);
      ln(x+step, PH-52, x+step, PH-32, BORDER, 1);
      ln(x+step, PH-32, x, PH-32, BORDER, 1);
      ln(x, PH-32, x, PH-52, BORDER, 1);
      ln(x + step/2, PH-50, x + step - 2, PH-42, BORDER, 1);
      ln(x + step - 2, PH-42, x + step/2, PH-34, BORDER, 1);
      ln(x + step/2, PH-34, x + 2, PH-42, BORDER, 1);
      ln(x + 2, PH-42, x + step/2, PH-50, BORDER, 1);
    }
    for (var y = 52; y < PH - 52; y += step) {
      ln(24, y, 24, y+step, BORDER, 1);
      ln(24, y+step, 44, y+step, BORDER, 1);
      ln(44, y+step, 44, y, BORDER, 1);
      ln(44, y, 24, y, BORDER, 1);
      ln(34, y+2, 42, y+step/2, BORDER, 1);
      ln(42, y+step/2, 34, y+step-2, BORDER, 1);
      ln(34, y+step-2, 26, y+step/2, BORDER, 1);
      ln(26, y+step/2, 34, y+2, BORDER, 1);
      ln(PW-44, y, PW-44, y+step, BORDER, 1);
      ln(PW-44, y+step, PW-24, y+step, BORDER, 1);
      ln(PW-24, y+step, PW-24, y, BORDER, 1);
      ln(PW-24, y, PW-44, y, BORDER, 1);
      ln(PW-34, y+2, PW-26, y+step/2, BORDER, 1);
      ln(PW-26, y+step/2, PW-34, y+step-2, BORDER, 1);
      ln(PW-34, y+step-2, PW-42, y+step/2, BORDER, 1);
      ln(PW-42, y+step/2, PW-34, y+2, BORDER, 1);
    }

    tx("PLATE XIX", PW - 20, 18, INK, 11, "r");

    // Layer 1: Header
    tx("PLATE XIX. — MONSTROUS MOONSHINE & THE TRIADIC CONVERSE RECONSTRUCTION", PW/2, 78, INK, 18, "c");
    tx("SEMIOTICS, GROUP THEORY & THE DUAL ORIENTATIONS OF THE SIGN-OBJECT-INTERPRETANT HEXAGRAM", PW/2, 98, MUTED, 12, "c");
    drawPanel(80, 110, PW - 160, 24, null, C("EFE7D6"), INK, 1.2);
    tx("INVESTIGATIONS INTO ENCODING, CONVERSE RELATIONS, AND THE ADMISSIBILITY FACTOR Q□", PW/2, 122.5, INK, 10.5, "c");

    // Layer 2: Fig 1
    var figX = 60, figY = 148, figW = PW - 120, figH = 385;
    drawPanel(figX, figY, figW, figH, "FIG. 1. THE DUAL TRIADIC HEXAGRAM: FORWARD & CONVERSE ORIENTATIONS");
    var cx = PW/2, cy = figY + 205;
    var rOuter = 118, rInner = 96;
    var getTriangle = function(radius, pointUp) {
      var startDeg = pointUp ? -90 : 90;
      return [0,1,2].map(function(i) {
        var rad = (startDeg + i*120) * Math.PI / 180;
        return {x: cx + radius * Math.cos(rad), y: cy + radius * Math.sin(rad)};
      });
    };
    var upOuter = getTriangle(rOuter, true);
    var upInner = getTriangle(rInner, true);
    var dnOuter = getTriangle(rOuter, false);
    var dnInner = getTriangle(rInner, false);

    var drawBand = function(outer, inner) {
      for (var i = 0; i < 3; i++) {
        var j = (i+1)%3;
        ln(outer[i].x, outer[i].y, outer[j].x, outer[j].y, WOOD_DARK, 1.5);
        ln(inner[i].x, inner[i].y, inner[j].x, inner[j].y, WOOD_DARK, 1.5);
        ln(outer[i].x, outer[i].y, inner[i].x, inner[i].y, WOOD_DARK, 1.5);
      }
    };
    drawBand(upOuter, upInner);
    drawBand(dnOuter, dnInner);

    drawPanel(cx - 72, cy - 18, 144, 36, null, CARD, INK, 1.2);
    tx("Combined Structure", cx, cy - 4, INK, 10.5, "c");
    tx("T = (T⁺, T⁻)", cx, cy + 11, INK, 10.5, "c");

    tx("Sign", cx, cy - rOuter - 12, INK, 12, "c");
    tx("Object", cx, cy + rOuter + 20, INK, 12, "c");
    tx("S", upOuter[1].x - 14, upOuter[1].y - 6, INK, 12, "r");
    tx("Sign", dnOuter[2].x - 14, dnOuter[2].y + 12, INK, 12, "r");
    tx("(Object)", upOuter[2].x + 14, upOuter[2].y - 6, INK, 12, "l");
    tx("Interpretant", dnOuter[1].x + 14, dnOuter[1].y + 12, INK, 12, "l");

    tx("Converse Hypothesis:", figX + 24, figY + 62, INK, 11, "l");
    tx("T⁻ ≐ (T⁺)⁻¹", figX + 42, figY + 78, INK, 11, "l");
    tx("Geometric Reversal", figX + 74, figY + 158, INK, 11, "c");
    tx("≠", figX + 74, figY + 172, INK, 11, "c");
    tx("Algebraic Inversion", figX + 74, figY + 186, INK, 11, "c");
    tx("Forward Triangle", figX + figW - 145, figY + 62, INK, 11, "l");
    tx("T⁺ = S → O → I → S", figX + figW - 145, figY + 78, INK, 11, "l");
    tx("Converse Triangle", figX + figW - 145, figY + 174, INK, 11, "l");
    tx("T⁻ = S → I → O → S", figX + figW - 145, figY + 190, INK, 11, "l");

    drawPanel(figX + 20, figY + figH - 62, 175, 44, null, CARD, INK, 1.2);
    tx("Q□ : Unresolved", figX + 107.5, figY + figH - 44, INK, 10.5, "c");
    tx("Admissibility Factor", figX + 107.5, figY + figH - 28, INK, 10.5, "c");
    tx("Historical Reference:", figX + figW - 20, figY + figH - 46, INK, 10.5, "r");
    tx("196884 = 196883 + 1", figX + figW - 20, figY + figH - 32, INK, 10.5, "r");
    tx("(Monstrous Moonshine — j(q) Coefficients", figX + figW - 20, figY + figH - 19, MUTED, 9.5, "r");
    tx("& Monster Group Representations)", figX + figW - 20, figY + figH - 8, MUTED, 9.5, "r");

    // Layer 3: Fig 2
    figX = 60; figY = 546; figW = PW - 120; figH = 215;
    drawPanel(figX, figY, figW, figH, "FIG. 2. ENCODING, EVALUATION & RECONSTRUCTION DYNAMICS");
    var colW = (figW - 36) / 2;
    var colY = figY + 30, colH = figH - 38;
    var leftX = figX + 12;
    drawPanel(leftX, colY, colW, colH, "ENCODING & RECONSTRUCTION", null, INK, 1.1);
    tx("Encoding: E : P → C", leftX + 12, colY + 38, INK, 10.5, "l");
    tx("Decoding: D : C → P", leftX + 12, colY + 54, INK, 10.5, "l");
    tx("Reconstruction Condition:", leftX + 12, colY + 74, INK, 10.5, "l");
    tx("D(E(p)) = p,  ∀p ∈ P_admissible", leftX + 12, colY + 90, INK, 10.5, "l");
    tx("Original Distinction:", leftX + 12, colY + 112, INK, 10.5, "l");
    tx("Eval(P) = encode(P)", leftX + 12, colY + 128, INK, 10.5, "l");
    tx("(Distinct Operations requiring defined equivalence)", leftX + 12, colY + 142, MUTED, 9.5, "l");
    var loopX = leftX + colW - 65, loopY = colY + 78;
    tx("P", loopX - 24, loopY + 4, INK, 11, "c");
    tx("C", loopX + 24, loopY + 4, INK, 11, "c");
    tx("Encoded", loopX + 34, loopY - 16, INK, 9, "c");
    tx("Error or", loopX + 34, loopY + 24, INK, 9, "c");
    tx("residual", loopX + 34, loopY + 34, INK, 9, "c");
    arrow(loopX - 16, loopY - 8, loopX + 16, loopY - 8);
    arrow(loopX + 16, loopY + 10, loopX - 16, loopY + 10);
    tx("E", loopX, loopY - 14, INK, 10.5, "c");
    tx("D", loopX, loopY + 21, INK, 10.5, "c");
    arrow(loopX + 32, loopY + 16, loopX + 26, loopY + 8);

    var rightX = figX + 24 + colW;
    drawPanel(rightX, colY, colW, colH, "ADMISSIBILITY & RECONSTRUCTION HYPOTHESIS", null, INK, 1.1);
    tx("Admissibility Factor: Q□(T⁺, T⁻)", rightX + 12, colY + 36, INK, 10.5, "l");
    tx("Verification Process:", rightX + 12, colY + 52, INK, 10.5, "l");
    var steps = ["Catalog", "Compare", "Cross-\nreference", "Extract\nStructure", "Test", "Interpret"];
    var sx2 = rightX + 12, sy2 = colY + 60;
    for (var idx = 0; idx < steps.length; idx++) {
      var label = steps[idx];
      var sw = (idx === 2 || idx === 3) ? 46 : 40;
      var sh = 20;
      drawPanel(sx2, sy2, sw, sh, null, C("F7F2E7"), INK, 0.9);
      var lines = label.split("\n");
      for (var li = 0; li < lines.length; li++) {
        tx(lines[li], sx2 + sw/2, sy2 + (lines.length === 1 ? sh/2 + 2.5 : 7.5 + li*8.5), INK, 8, "c");
      }
      if (idx < steps.length - 1) {
        arrow(sx2 + sw + 1, sy2 + sh/2, sx2 + sw + 6, sy2 + sh/2);
      }
      sx2 += sw + 7;
    }
    tx("Fundamental Distinctions:", rightX + 12, colY + 95, INK, 10, "l");
    var distinctions = [
      "1. Geometric reversal ≠ algebraic inversion.",
      "2. Encoding ≠ evaluation without defined equivalence.",
      "3. Reconstruction requires an explicit converse mapping.",
      "4. Admissibility does not imply invertibility.",
      "5. Visual symmetry does not establish mathematical closure."
    ];
    for (var i = 0; i < distinctions.length; i++) {
      tx(distinctions[i], rightX + 12, colY + 108 + i*11.5, INK, 9.5, "l");
    }

    // Layer 4: Fig 3
    figX = 60; figY = 774; figW = PW - 120; figH = 115;
    drawPanel(figX, figY, figW, figH, "FIG. 3. GROUP-THEORETIC & SEMIOTIC DUALITY (MONSTROUS MOONSHINE)");
    var lx = figX + 42, ly = figY + 68;
    ln(lx, ly - 32, lx - 18, ly + 16, INK, 1.5);
    ln(lx, ly - 32, lx + 18, ly + 16, INK, 1.5);
    var mx = figX + 185;
    tx("Modular function coefficients", mx, figY + 42, INK, 10.5, "c");
    tx("j(τ) = q⁻¹ + 744 + 196884 q + ...", mx, figY + 57, INK, 11, "c");
    arrow(mx, figY + 62, mx, figY + 74);
    tx("Monster Group dimensional decomposition", mx, figY + 86, INK, 10, "c");
    tx("196884 = 196883 + 1", mx, figY + 100, INK, 10.5, "c");
    var tx3 = figX + 415;
    tx("Sign", tx3 - 38, figY + 48, INK, 11, "c");
    tx("Object", tx3 + 42, figY + 48, INK, 11, "c");
    tx("Interpretant", tx3 - 38, figY + 96, INK, 11, "c");
    tx("Interpretant", tx3 + 42, figY + 96, INK, 11, "c");
    arrow(tx3 - 14, figY + 45, tx3 + 14, figY + 45);
    arrow(tx3 - 38, figY + 54, tx3 - 38, figY + 82);
    arrow(tx3 + 14, figY + 93, tx3 - 2, figY + 93);
    tx("S", tx3, figY + 40, INK, 10, "c");
    tx("S", tx3 - 48, figY + 70, INK, 10, "c");
    tx("O", tx3 + 52, figY + 70, INK, 10, "c");
    tx("O", tx3 + 6, figY + 105, INK, 10, "c");
    var rx3 = figX + figW - 72;
    tx("Numerical", rx3, figY + 52, INK, 10, "c");
    tx("correspondence", rx3, figY + 64, INK, 10, "c");
    tx("does not independently", rx3, figY + 76, INK, 10, "c");
    tx("validate the proposed", rx3, figY + 88, INK, 10, "c");
    tx("operator.", rx3, figY + 100, INK, 10, "c");

    // Layer 5: Footer
    tx("Published for the Study of Triadic Group Structures & Relational Admissibility", PW/2, PH - 10, MUTED, 10.5, "c");

    return out;
  })(hs);
}
