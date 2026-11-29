/* PettaFab download page. Edit DOWNLOADS only: file names, base URL and SHA-256 sums. */
var DOWNLOADS = {
  base: "https://github.com/pettafab/downloads/releases/latest/download/",
  files: {
    "mac-arm64":     { file: "PettaFab-mac-arm64.pkg",     sha256: "9fb7be1152af4eed86a31f98442ca3923a9fb0f0264d56936d010a32a16fb882", version: "0.1.13" },
    "mac-intel":     { file: "PettaFab-mac-intel.pkg",     sha256: "cf2e66922f27b59a97818781846c2d86245a88c58fa6f828b2fead4b090cef47", version: "0.1.13" },
    "windows-x64":   { file: "PettaFab-windows-x64.msi",   sha256: "a8003a72e19004554f74494d2ce757d424d81c47c42309b0ac826a0613ff8e08", version: "0.1.13" },
    "windows-arm64": { file: "PettaFab-windows-arm64.msi", sha256: "67b9568a8c9a103cc1830f64da28a88eac5b7a53581f0fe883956b481442ccc9", version: "0.1.13" },
    "linux-amd64":   { file: "PettaFab-linux-amd64.deb",   sha256: "f71488ee8c61e6f617d98e8723d6f8dab2ca52ef1cc57b93940b39ea92e4619a", version: "0.1.13" },
    "linux-arm64":   { file: "PettaFab-linux-arm64.deb",   sha256: "c4d36cf037c21d46baf98d01f449e80e73bca14a9aca66e7b7182667e78c64fd", version: "0.1.13" }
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
