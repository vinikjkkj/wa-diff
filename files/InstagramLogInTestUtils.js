__d(
  "InstagramLogInTestUtils",
  ["ExecutionEnvironment", "gkx"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s() {
      if ((e || (e = r("ExecutionEnvironment"))).canUseDOM) {
        var t,
          n = (t = window.location) == null ? void 0 : t.hostname,
          o = r("gkx")("3778");
        return o ? c(n) : c(n) && !1;
      }
      return !1;
    }
    function u() {
      if ((e || (e = r("ExecutionEnvironment"))).canUseDOM) {
        var t,
          n = (t = window.location) == null ? void 0 : t.hostname;
        if (c(n) && r("gkx")("3778"))
          return (
            "https://" +
            n
              .replace("business", "www")
              .replace("instagram", "facebook")
              .replace("adsmanager", "www")
          );
        if (c(n))
          return (
            "https://" +
            n.replace("business", "www").replace("instagram", "facebook")
          );
      }
      return "https://www.facebook.com";
    }
    function c(e) {
      var t = e == null ? void 0 : e.includes(".od."),
        n = e == null ? void 0 : e.includes(".intern."),
        r = e == null ? void 0 : e.includes(".instance-hg.");
      return t || r || n;
    }
    ((l.shouldOverrideWithOIDC = s), (l.getFacebookHost = u));
  },
  98,
);
