/*
 * Browser Cartridge Console (BCC)
 * Version: 0.1
 * File: console/console.js
 *
 * Purpose:
 * Console initialization, state management,
 * user controls, and display coordination.
 *
 * Classification: 005.1 Programming
 */

"use strict";

/* 1. CONSOLE STATES */

const BCC_STATES = Object.freeze({
  READY: "READY",
  BUSY: "BUSY",
  VALIDATED: "VALIDATED",
  LOADED: "LOADED",
  RUNNING: "RUNNING",
  STOPPED: "STOPPED",
  ERROR: "ERROR"
});

/* 2. CONSOLE STATE */

const BCC = {
  version: "0.1",

  state: BCC_STATES.READY,

  cartridge: null,

  runtime: null,

  initialized: false,

  busy: false,
};

/* 3. DOM REFERENCES */

const BCC_UI = {
  console: null,

  cartridgeName: null,
  cartridgeRuntime: null,

  insertButton: null,
  runButton: null,
  stopButton: null,
  ejectButton: null,

  home: null,
  frame: null,

  systemState: null,
  systemMessage: null
};

/* 4. INITIALIZATION */

function initializeConsole() {

  if (BCC.initialized) {
    return;
  }

  BCC_UI.console =
    document.getElementById("bcc-console");

  BCC_UI.cartridgeName =
    document.getElementById("cartridge-name");

  BCC_UI.cartridgeRuntime =
    document.getElementById("cartridge-runtime");

  BCC_UI.insertButton =
    document.getElementById("insert-button");

  BCC_UI.runButton =
    document.getElementById("run-button");

  BCC_UI.stopButton =
    document.getElementById("stop-button");

  BCC_UI.ejectButton =
    document.getElementById("eject-button");

  BCC_UI.home =
    document.getElementById("console-home");

  BCC_UI.frame =
    document.getElementById("cartridge-frame");

  BCC_UI.systemState =
    document.getElementById("system-state");

  BCC_UI.systemMessage =
    document.getElementById("system-message");

  const requiredElements = Object.values(BCC_UI);

  if (requiredElements.some(element => !element)) {
    console.error(
      "BCC initialization failed: missing DOM elements."
    );
    return;
  }

  BCC_UI.insertButton.addEventListener(
    "click",
    handleInsert
  );

  BCC_UI.runButton.addEventListener(
    "click",
    handleRun
  );

  BCC_UI.stopButton.addEventListener(
    "click",
    handleStop
  );

  BCC_UI.ejectButton.addEventListener(
    "click",
    handleEject
  );

  BCC.initialized = true;

  setConsoleState(
    BCC_STATES.READY,
    "Console initialized."
  );

  showConsoleHome();
}

/* 5. STATE MANAGEMENT */

function setConsoleState(state, message = "") {

  if (!Object.values(BCC_STATES).includes(state)) {
    console.error("Invalid console state:", state);
    return;
  }

  BCC.state = state;

  BCC_UI.systemState.textContent = state;

  BCC_UI.systemMessage.textContent = message;

  updateConsoleControls();
}

async function performConsoleOperation(
  operation,
  action
) {

  if (BCC.busy) {
    return;
  }

  BCC.busy = true;

  setConsoleState(
    BCC_STATES.BUSY,
    `${operation} in progress.`
  );

  try {
    await action();
  } catch (error) {

    setConsoleState(
      BCC_STATES.ERROR,
      error instanceof Error
        ? error.message
        : String(error)
    );

  } finally {

    BCC.busy = false;
    updateConsoleControls();

  }
}

/* 6. CONTROL MANAGEMENT */

function updateConsoleControls() {

  const hasCartridge = BCC.cartridge !== null;
  const busy = BCC.busy;

  const isRunning =
    BCC.state === BCC_STATES.RUNNING;

  const canRun =
    hasCartridge &&
    !busy &&
    (
      BCC.state === BCC_STATES.LOADED ||
      BCC.state === BCC_STATES.STOPPED
    );

  BCC_UI.insertButton.disabled =
    busy || hasCartridge;

  BCC_UI.runButton.disabled = !canRun;

  BCC_UI.stopButton.disabled =
    busy || !isRunning;

  BCC_UI.ejectButton.disabled =
    busy || !hasCartridge;
}

/* 7. CARTRIDGE INFORMATION */

function updateCartridgeInformation() {

  if (!BCC.cartridge) {

    BCC_UI.cartridgeName.textContent = "None";

    BCC_UI.cartridgeRuntime.textContent = "None";

    return;
  }

  BCC_UI.cartridgeName.textContent =
    BCC.cartridge.name || "Unknown";

  BCC_UI.cartridgeRuntime.textContent =
    BCC.cartridge.runtime || "Unknown";
}

/* 8. DISPLAY MANAGEMENT */

function showConsoleHome() {

  BCC_UI.home.hidden = false;

  BCC_UI.frame.hidden = true;
}

function showCartridgeDisplay() {

  BCC_UI.home.hidden = true;

  BCC_UI.frame.hidden = false;
}

function clearCartridgeDisplay() {

  BCC_UI.frame.removeAttribute("src");

  BCC_UI.frame.srcdoc = "";

  showConsoleHome();
}

/* 9. INSERT CONTROL */
async function handleInsert() {

  if (BCC.busy || BCC.cartridge) return;

  await performConsoleOperation("Insert", async () => {

    if (typeof window.BCCLoader?.insert !== "function") {
      throw new Error("Cartridge loader unavailable.");
    }

    const cartridge = await window.BCCLoader.insert();

    if (!cartridge) {
      setConsoleState(
        BCC_STATES.READY,
        "Insertion cancelled."
      );
      return;
    }

    BCC.cartridge = cartridge;
    updateCartridgeInformation();

    setConsoleState(
      BCC_STATES.LOADED,
      `Cartridge loaded: ${cartridge.name}`
    );

  });
}

async function handleRun() {

  if (
    BCC.busy ||
    !BCC.cartridge ||
    ![
      BCC_STATES.LOADED,
      BCC_STATES.STOPPED
    ].includes(BCC.state)
  ) return;

  await performConsoleOperation("Run", async () => {

    if (typeof window.BCCLoader?.start !== "function") {
      throw new Error("Cartridge runtime unavailable.");
    }

    try {

      await window.BCCLoader.start(
        BCC.cartridge,
        BCC_UI.frame
      );

      showCartridgeDisplay();

      setConsoleState(
        BCC_STATES.RUNNING,
        `Running: ${BCC.cartridge.name}`
      );

    } catch (error) {

      clearCartridgeDisplay();
      throw error;

    }

  });
}

async function handleStop() {

  if (
    BCC.busy ||
    BCC.state !== BCC_STATES.RUNNING
  ) return;

  await performConsoleOperation("Stop", async () => {

    try {

      await window.BCCLoader.stop(
        BCC.cartridge,
        BCC_UI.frame
      );

    } finally {
      clearCartridgeDisplay();
    }

    setConsoleState(
      BCC_STATES.STOPPED,
      "Cartridge stopped."
    );

  });
}

async function handleEject() {

  if (BCC.busy || !BCC.cartridge) return;

  await performConsoleOperation("Eject", async () => {

    const cartridge = BCC.cartridge;

    if (window.BCCLoader.isRunning()) {

      await window.BCCLoader.stop(
        cartridge,
        BCC_UI.frame
      );

    }

    await window.BCCLoader.eject(cartridge);

    clearCartridgeDisplay();

    BCC.cartridge = null;
    BCC.runtime = null;

    updateCartridgeInformation();

    setConsoleState(
      BCC_STATES.READY,
      "Cartridge ejected. Console ready."
    );

  });
}

/* 13. PUBLIC CONSOLE INTERFACE */

window.BCCConsole = Object.freeze({

  getState() {
    return BCC.state;
  },

  getCartridge() {
    return BCC.cartridge;
  },

  getVersion() {
    return BCC.version;
  }

});

/* 14. STARTUP */

if (document.readyState === "loading") {

  document.addEventListener(
    "DOMContentLoaded",
    initializeConsole,
    { once: true }
  );

} else {

  initializeConsole();

}
