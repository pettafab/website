/* PettaFab download page. Edit DOWNLOADS only: file names, base URL and SHA-256 sums. */
var DOWNLOADS = {
  base: "https://github.com/pettafab/downloads/releases/latest/download/",
  files: {
    "mac-arm64":     { file: "PettaFab-mac-arm64.pkg",     sha256: "647a62427c43b7f23febe09692e79660b60298d62368e9365227bcb0f9ea16a4", version: "0.1.11" },
    "mac-intel":     { file: "PettaFab-mac-intel.pkg",     sha256: "d89460fe6383755dad6b7fc15a3acfeef7b579baed81ad6c152d2c059b18b592", version: "0.1.11" },
    "windows-x64":   { file: "PettaFab-windows-x64.msi",   sha256: "1d895f47897d3a5c27ee8d03876d874cff445efc228187cb4030e7616e3d8460", version: "" },
    "windows-arm64": { file: "PettaFab-windows-arm64.msi", sha256: "23a8f6c06b829f0a5a34e7555f321353250a2a276d58065b397bcd88e8a6f5dd", version: "" },
    "linux-amd64":   { file: "PettaFab-linux-amd64.deb",   sha256: "eaf77876663bbbe333a29e1a4adbc59d1a61fa33b346833c7aa7973ca1decab2", version: "0.1.10" },
    "linux-arm64":   { file: "PettaFab-linux-arm64.deb",   sha256: "fdf08053b48f9fc6837438d41161c865fd816c3de3bedf3afe2e4de1f2628f88", version: "0.1.10" }
  }
};

(function () {
  "use strict";
  var NAMES = {
    "mac-arm64": "Mac with Apple Silicon", "mac-intel": "Mac with Intel",
    "windows-x64": "Windows PC (x64)", "windows-arm64": "Windows PC on ARM",
    "linux-amd64": "Linux computer (amd64)", "linux-arm64": "Linux computer (arm64)"
  };

  // Links and checksums from the one data object.
  Object.keys(DOWNLOADS.files).forEach(function (id) {
    var f = DOWNLOADS.files[id];
    document.querySelectorAll('[data-file="' + id + '"]').forEach(function (a) {
      a.href = DOWNLOADS.base + f.file;
      a.setAttribute("download", f.file);
      a.setAttribute("aria-label", "Download " + f.file);
    });
    if (f.version) {
      document.querySelectorAll('[data-file="' + id + '"] small').forEach(function (sm) { sm.textContent += " · version " + f.version; });
    }
    document.querySelectorAll('[data-sum="' + id + '"]').forEach(function (c) {
      if (f.sha256) { c.textContent = f.sha256; }
      else { c.textContent = "published with the release"; c.classList.add("pending"); }
    });
  });

  // Highlight the visitor's platform.
  function highlight(id, sure) {
    var el = document.querySelector('.file[data-id="' + id + '"]');
    if (!el) return;
    document.querySelectorAll(".file.is-mine").forEach(function (x) { x.classList.remove("is-mine"); });
    el.classList.add("is-mine");
    var os = el.closest(".os");
    if (os && os.parentNode.firstElementChild !== os) os.parentNode.insertBefore(os, os.parentNode.firstElementChild);
    var d = document.getElementById("detected");
    if (d) {
      d.textContent = "This looks like a " + NAMES[id] + (sure ? "." : ". Check the notes if you are not sure.");
      d.hidden = false;
    }
  }

  var ua = navigator.userAgent || "";
  var plat = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || "";
  var mobile = /Android|iPhone|iPad|iPod/i.test(ua) || (navigator.userAgentData && navigator.userAgentData.mobile);
  if (mobile) {
    var d = document.getElementById("detected");
    if (d) { d.textContent = "These installers are for desktop and laptop computers."; d.hidden = false; }
    return;
  }
  var os = /Mac/i.test(plat) || /Macintosh/.test(ua) ? "mac" : /Win/i.test(plat) || /Windows/.test(ua) ? "windows" : /Linux/i.test(plat) || /Linux/.test(ua) ? "linux" : "";
  if (!os) return;
  var guess = { mac: "mac-arm64", windows: "windows-x64", linux: /aarch64|arm64/i.test(ua) ? "linux-arm64" : "linux-amd64" }[os];
  highlight(guess, os === "linux");

  // Chromium browsers can tell the processor; Safari and Firefox cannot.
  if (navigator.userAgentData && navigator.userAgentData.getHighEntropyValues) {
    navigator.userAgentData.getHighEntropyValues(["architecture"]).then(function (v) {
      var arm = v.architecture === "arm", x86 = v.architecture === "x86";
      if (!arm && !x86) return;
      var id = os === "mac" ? (arm ? "mac-arm64" : "mac-intel")
             : os === "windows" ? (arm ? "windows-arm64" : "windows-x64")
             : (arm ? "linux-arm64" : "linux-amd64");
      highlight(id, true);
    }).catch(function () {});
  }
})();
