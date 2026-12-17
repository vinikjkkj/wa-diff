__d(
  "WAWebBorderlessPipTracker",
  ["WAWebPipController"],
  function (t, n, r, o, a, i, l) {
    var e = "_pip_did_open",
      s = "_pip_did_close",
      u = null,
      c = !1;
    function d() {
      c || ((c = !0), r("WAWebPipController").on("all", p));
    }
    function m(e) {
      return u === e;
    }
    function p(t) {
      t.endsWith(e)
        ? (u = t.slice(0, -e.length))
        : t === "" + (u != null ? u : "") + s && (u = null);
    }
    ((l.trackPipMessages = d), (l.isMsgIdInPip = m));
  },
  98,
);
