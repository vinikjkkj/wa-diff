__d(
  "adsMgmtTableDefaultViewPort",
  ["ExecutionEnvironment", "gkx", "qex"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = 10,
      u = 10,
      c = 120,
      d = 30;
    function m() {
      return r("gkx")("5348") || r("qex")._("1993") === !0;
    }
    function p() {
      var t = 0;
      (e || (e = r("ExecutionEnvironment"))).canUseDOM &&
        (t = window.innerWidth);
      var n = Math.max(u, Math.min(d, Math.ceil(t / c))),
        o = n > u && !m() && r("qex")._("493") === !0;
      return {
        rowInterval: [0, s],
        columnInterval: [0, o ? n : u],
        showFooter: !0,
      };
    }
    var _ = p(),
      f = _;
    l.default = f;
  },
  98,
);
