/* PettaFab download page. Edit DOWNLOADS only: file names, base URL and SHA-256 sums. */
var DOWNLOADS = {
  base: "https://github.com/pettafab/downloads/releases/latest/download/",
  files: {
    "mac-arm64":     { file: "PettaFab-mac-arm64.pkg",     sha256: "cdf98df2cc50c184a518ee1d6eb301fa126e7649e42ebdf1f6ef572871ec2d42", version: "0.1.12" },
    "mac-intel":     { file: "PettaFab-mac-intel.pkg",     sha256: "03802c1bec33afe73fbf09fea3bfa3e9878eeaeffc9134bf5e7f0e12d11d2f13", version: "0.1.12" },
    "windows-x64":   { file: "PettaFab-windows-x64.msi",   sha256: "4129765578471c8c2024f559bb2b55e5a1d276741ef405de7962adf3935c1a9d", version: "0.1.12" },
    "windows-arm64": { file: "PettaFab-windows-arm64.msi", sha256: "19edc617222b1e63183a315eb4d2a908c2ec01cf69ed7500ed18eb610cbf188e", version: "0.1.12" },
    "linux-amd64":   { file: "PettaFab-linux-amd64.deb",   sha256: "b66ac4f15a334a3bd5d08757f6127ee603c79242ce0a9f3da50d761d52f135a5", version: "0.1.12" },
    "linux-arm64":   { file: "PettaFab-linux-arm64.deb",   sha256: "7c994a986d7e08fd4abecdaffb634e84e3aaf3d587c1582b578c87113114a574", version: "0.1.12" }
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
