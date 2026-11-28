/* PettaFab v3: film slot. Click to play, captions on by default, no autoplay.
   Until /media/pettafab-film.mp4 exists, the poster shows "Film coming soon". */
(function () {
  "use strict";
  var SRC = "media/pettafab-film.mp4";
  var VTT = "media/pettafab-film.vtt";
  var screen = document.getElementById("screen");
  var play = document.getElementById("play");
  var soon = document.getElementById("soon");
  if (!screen || !play || !soon || !window.fetch) return;

  function ready() { soon.hidden = true; play.hidden = false; }

  fetch(SRC, { method: "HEAD", cache: "no-store" }).then(function (r) {
    if (r.ok) ready();
  }).catch(function () {});

  play.addEventListener("click", function () {
    var v = document.createElement("video");
    v.controls = true;
    v.playsInline = true;
    v.preload = "auto";
    v.setAttribute("aria-label", "The PettaFab film");
    var s = document.createElement("source");
    s.src = SRC; s.type = "video/mp4";
    var t = document.createElement("track");
    t.kind = "captions"; t.src = VTT; t.srclang = "en"; t.label = "English"; t.default = true;
    v.appendChild(s); v.appendChild(t);
    var showCaptions = function () {
      for (var i = 0; i < v.textTracks.length; i++) {
        if (v.textTracks[i].kind === "captions") v.textTracks[i].mode = "showing";
      }
    };
    v.addEventListener("loadedmetadata", showCaptions);
    var fail = function () {
      if (v.parentNode) v.parentNode.removeChild(v);
      play.hidden = true;
      soon.hidden = false;
    };
    s.addEventListener("error", fail);
    play.hidden = true;
    screen.appendChild(v);
    showCaptions();
    var p = v.play();
    if (p && p.catch) p.catch(function () {});
    v.focus();
  });
})();
