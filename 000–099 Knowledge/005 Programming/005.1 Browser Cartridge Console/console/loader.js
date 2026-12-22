/*
 * Browser Cartridge Console (BCC)
 * Version: 0.1
 * File: console/loader.js
 *
 * Purpose:
 * Cartridge discovery, validation, loading,
 * execution, stopping, and ejection.
 *
 * Classification: 005.1 Programming
 */

"use strict";

(() => {

  /* 1. PLATFORM CONSTANTS */

  const BCC_FORMAT = "bcc-cartridge";
  const BCC_VERSION = "0.1";
  const BCC_RUNTIME = "web";

  const MAX_MANIFEST_BYTES = 65536;

  /*
   * Cartridge paths are relative to console/.
   *
   * This initial catalog is temporary.
   * Later versions will support external packages.
   */

  const CARTRIDGE_CATALOG = Object.freeze([
    {
      id: "example.hello",
      path: "../cartridges/hello/"
    },
    {
      id: "example.demo",
      path: "../cartridges/demo/"
    }
  ]);

  /* 2. LOADER STATE */

  let activeCartridge = null;
  let activeFrame = null;
  let running = false;
  let busy = false;

  /* 3. ERROR HANDLING */

  function loaderError(message) {
    throw new Error(`BCC Loader: ${message}`);
  }

  /* 4. URL VALIDATION */

  function resolvePackageURL(path) {

    const url = new URL(path, document.baseURI);

    if (url.origin !== window.location.origin) {
      loaderError("External cartridge origins are unsupported.");
    }

    if (!["http:", "https:"].includes(url.protocol)) {
      loaderError("Unsupported cartridge protocol.");
    }

    return url;
  }

  function resolveEntryURL(baseURL, entry) {

    if (
      typeof entry !== "string" ||
      !/^[A-Za-z0-9_-]+(?:\/[A-Za-z0-9_-]+)*\.html$/.test(entry)
    ) {
      loaderError("Invalid cartridge entry point.");
    }

    const url = new URL(entry, baseURL);

    if (!url.href.startsWith(baseURL.href)) {
      loaderError("Entry point escapes cartridge directory.");
    }

    return url;
  }

  /* 5. MANIFEST VALIDATION */

  function validateManifest(manifest) {

    if (
      !manifest ||
      typeof manifest !== "object" ||
      Array.isArray(manifest)
    ) {
      loaderError("Invalid manifest structure.");
    }

    if (manifest.format !== BCC_FORMAT) {
      loaderError("Unsupported cartridge format.");
    }

    if (manifest.formatVersion !== BCC_VERSION) {
      loaderError("Unsupported cartridge format version.");
    }

    if (manifest.apiVersion !== BCC_VERSION) {
      loaderError("Incompatible console API version.");
    }

    if (manifest.runtime !== BCC_RUNTIME) {
      loaderError("Unsupported cartridge runtime.");
    }

    if (
      typeof manifest.id !== "string" ||
      !/^[A-Za-z0-9._-]{1,128}$/.test(manifest.id)
    ) {
      loaderError("Invalid cartridge identifier.");
    }

    if (
      typeof manifest.name !== "string" ||
      manifest.name.trim().length === 0 ||
      manifest.name.length > 128
    ) {
      loaderError("Invalid cartridge name.");
    }

    if (
      typeof manifest.entry !== "string" ||
      manifest.entry.length === 0
    ) {
      loaderError("Missing cartridge entry point.");
    }

    if (!Array.isArray(manifest.capabilities)) {
      loaderError("Invalid capability declaration.");
    }

    /*
     * Version 0.1 does not grant optional
     * console-mediated capabilities.
     */

    if (manifest.capabilities.length !== 0) {
      loaderError("Optional capabilities are not supported.");
    }

    return true;
  }

  /* 6. MANIFEST LOADING */

  async function loadManifest(baseURL) {

    const manifestURL = new URL(
      "manifest.json",
      baseURL
    );

    const response = await fetch(manifestURL);

    if (!response.ok) {
      loaderError(
        `Manifest request failed: ${response.status}`
      );
    }

    const declaredLength = Number(
      response.headers.get("content-length")
    );

    if (
      Number.isFinite(declaredLength) &&
      declaredLength > MAX_MANIFEST_BYTES
    ) {
      loaderError("Manifest exceeds size limit.");
    }

    const text = await response.text();

    if (new TextEncoder().encode(text).length >
        MAX_MANIFEST_BYTES) {
      loaderError("Manifest exceeds size limit.");
    }

    let manifest;

    try {
      manifest = JSON.parse(text);
    } catch {
      loaderError("Manifest contains invalid JSON.");
    }

    validateManifest(manifest);

    return manifest;
  }

  /* 7. CARTRIDGE CONSTRUCTION */

  async function createCartridge(catalogEntry) {

    const baseURL = resolvePackageURL(
      catalogEntry.path
    );

    const manifest = await loadManifest(baseURL);

    if (manifest.id !== catalogEntry.id) {
      loaderError("Cartridge identity mismatch.");
    }

    const entryURL = resolveEntryURL(
      baseURL,
      manifest.entry
    );

    return Object.freeze({
      id: manifest.id,
      name: manifest.name,
      runtime: manifest.runtime,
      version: manifest.formatVersion,
      apiVersion: manifest.apiVersion,
      capabilities: Object.freeze(
        [...manifest.capabilities]
      ),
      baseURL: baseURL.href,
      entryURL: entryURL.href
    });
  }

  /* 8. CARTRIDGE SELECTION */

  async function selectCartridge() {

    const choices = CARTRIDGE_CATALOG.map(
      (item, index) =>
        `${index + 1}. ${item.id}`
    ).join("\n");

    const selection = window.prompt(
      `Select cartridge:\n${choices}`
    );

    if (selection === null) {
      return null;
    }

    const number = Number(selection.trim());

    if (
      !Number.isInteger(number) ||
      number < 1 ||
      number > CARTRIDGE_CATALOG.length
    ) {
      loaderError("Invalid cartridge selection.");
    }

    return CARTRIDGE_CATALOG[number - 1];
  }

  /* 9. INSERT CARTRIDGE */

  async function insert() {

    if (busy) {
      loaderError("Loader is busy.");
    }

    if (activeCartridge) {
      loaderError("A cartridge is already inserted.");
    }

    busy = true;

    try {

      const selection = await selectCartridge();

      if (!selection) {
        return null;
      }

      const cartridge = await createCartridge(
        selection
      );

      activeCartridge = cartridge;

      return cartridge;

    } finally {
      busy = false;
    }
  }

  /* 10. CARTRIDGE EXECUTION */

  async function start(cartridge, frame) {

    if (busy) {
      loaderError("Loader is busy.");
    }

    if (!activeCartridge) {
      loaderError("No cartridge inserted.");
    }

    if (cartridge !== activeCartridge) {
      loaderError("Cartridge identity mismatch.");
    }

    if (!(frame instanceof HTMLIFrameElement)) {
      loaderError("Invalid cartridge display.");
    }

    if (running) {
      loaderError("Cartridge is already running.");
    }

    busy = true;

    try {

      /*
       * The HTML shell defines the iframe sandbox.
       * The loader verifies its expected restrictions.
       */

      const sandbox = frame.sandbox;

      if (
        !sandbox.contains("allow-scripts") ||
        sandbox.contains("allow-same-origin")
      ) {
        loaderError("Unsupported iframe sandbox configuration.");
      }

      /*
       * Load the cartridge into its isolated frame.
       */

      frame.removeAttribute("srcdoc");

      const loaded = new Promise((resolve, reject) => {

        const timeout = setTimeout(() => {
          cleanup();
          reject(new Error("Cartridge load timed out."));
        }, 10000);

        function cleanup() {
          clearTimeout(timeout);
          frame.removeEventListener("load", onLoad);
          frame.removeEventListener("error", onError);
        }

        function onLoad() {
          cleanup();
          resolve();
        }

        function onError() {
          cleanup();
          reject(new Error("Cartridge frame load failed."));
        }

        frame.addEventListener("load", onLoad, {
          once: true
        });

        frame.addEventListener("error", onError, {
          once: true
        });

      });

      frame.src = cartridge.entryURL;

      await loaded;

      activeFrame = frame;
      running = true;

      return true;

    } catch (error) {

      frame.removeAttribute("src");
      frame.srcdoc = "";

      activeFrame = null;
      running = false;

      throw error;

    } finally {
      busy = false;
    }
  }

  /* 11. STOP CARTRIDGE */

  async function stop(cartridge, frame) {

    if (busy) {
      loaderError("Loader is busy.");
    }

    if (cartridge !== activeCartridge) {
      loaderError("Cartridge identity mismatch.");
    }

    busy = true;

    try {

      const target = activeFrame || frame;

      if (target instanceof HTMLIFrameElement) {
        target.removeAttribute("src");
        target.srcdoc = "";
      }

      activeFrame = null;
      running = false;

      return true;

    } finally {
      busy = false;
    }
  }

  /* 12. EJECT CARTRIDGE */

  async function eject(cartridge) {

    if (busy) {
      loaderError("Loader is busy.");
    }

    if (cartridge !== activeCartridge) {
      loaderError("Cartridge identity mismatch.");
    }

    busy = true;

    try {

      if (activeFrame) {
        activeFrame.removeAttribute("src");
        activeFrame.srcdoc = "";
      }

      activeFrame = null;
      activeCartridge = null;
      running = false;

      return true;

    } finally {
      busy = false;
    }
  }

  /* 13. PUBLIC LOADER INTERFACE */

  window.BCCLoader = Object.freeze({

    version: BCC_VERSION,

    insert,
    start,
    stop,
    eject,

    getActiveCartridge() {
      return activeCartridge;
    },

    isRunning() {
      return running;
    },

    getCatalog() {
      return CARTRIDGE_CATALOG.map(
        item => ({ ...item })
      );
    }

  });

})();
