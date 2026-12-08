__d(
  "WAWebVoipThreadPoolIdleRelease",
  ["WAWebVoipWaCallEnums"],
  function (t, n, r, o, a, i, l) {
    var e = 3e4,
      s = !1,
      u = null;
    function c(e) {
      ((s = e !== o("WAWebVoipWaCallEnums").CallState.None), m());
    }
    function d(t, n) {
      s ||
        (m(),
        (u = window.setTimeout(function () {
          ((u = null), n() || t());
        }, e)));
    }
    function m() {
      u != null && (window.clearTimeout(u), (u = null));
    }
    ((l.noteCallState = c), (l.noteGrowth = d));
  },
  98,
);
