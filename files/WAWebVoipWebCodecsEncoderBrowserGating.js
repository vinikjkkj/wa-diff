__d(
  "WAWebVoipWebCodecsEncoderBrowserGating",
  ["WAWebUA", "justknobx"],
  function (t, n, r, o, a, i, l) {
    var e = { chromium: 1, firefox: 2, safari: 4, other: 8 };
    function s() {
      var e = r("justknobx")._("8756");
      return Math.floor(e / u()) % 2 === 1;
    }
    function u() {
      return o("WAWebUA").UA.isFirefox
        ? e.firefox
        : o("WAWebUA").UA.isSafari
          ? e.safari
          : o("WAWebUA").UA.isBlink
            ? e.chromium
            : e.other;
    }
    ((l.isWebCodecsEncoderDisabledForBrowser = s), (l.getBrowserBit = u));
  },
  98,
);
