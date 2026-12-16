__d(
  "WAWebVoipWebCodecsUnreliableBrowsers",
  ["WAWebUA"],
  function (t, n, r, o, a, i, l) {
    var e = 128,
      s = 138;
    function u(t) {
      var n;
      if (
        (t === void 0 && (t = o("WAWebUA").UA),
        !t.isBlink || t.os !== o("WAWebUA").OS_TYPE.MAC)
      )
        return !1;
      var r = parseInt((n = t.parser.getEngine().version) != null ? n : "", 10);
      return r >= e && r <= s;
    }
    l.isWebCodecsUnreliableForBrowser = u;
  },
  98,
);
