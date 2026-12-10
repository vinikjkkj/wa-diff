__d(
  "CometRouteURL",
  ["CometRouteURLUtils", "CometRouteWindowURL", "useCurrentRoute"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      var e = r("useCurrentRoute")();
      if (e != null) {
        var t;
        return (t = e.canonicalUrl) != null ? t : e.url;
      } else {
        var n;
        return (n = o("CometRouteWindowURL").getWindowURL()) != null ? n : "";
      }
    }
    function s() {
      var t,
        n = e();
      return (t = o("CometRouteURLUtils").getURLPath(n)) != null ? t : "";
    }
    function u() {
      var t,
        n = e();
      return (t = o("CometRouteURLUtils").getURLQueryData(n)) != null ? t : {};
    }
    ((l.getWindowURL = o("CometRouteWindowURL").getWindowURL),
      (l.getWindowURLParams = o("CometRouteWindowURL").getWindowURLParams),
      (l.useRouteURL = e),
      (l.useRouteURLPath = s),
      (l.useRouteURLParams = u));
  },
  98,
);
