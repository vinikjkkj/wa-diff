__d(
  "AdsAppUtilsShared",
  [
    "AdsAPIObjectives",
    "PHPQuerySerializer",
    "URI",
    "URIBase",
    "isCanvasAppURI",
    "isFacebookURI",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u;
    function c(e) {
      return (
        e === r("AdsAPIObjectives").APP_INSTALLS ||
        e === r("AdsAPIObjectives").MOBILE_APP_INSTALLS ||
        e === r("AdsAPIObjectives").CANVAS_APP_INSTALLS
      );
    }
    function d(e) {
      if (e == null) return !1;
      var t = _(e);
      return !!t && r("isCanvasAppURI")(t);
    }
    function m(e) {
      if (e == null) return !1;
      var t = _(e);
      return (
        !!t && r("isFacebookURI")(t) && t.getPath() === "/gameroom_ad_target"
      );
    }
    function p(e) {
      return e == null ? !1 : d(e) || m(e);
    }
    function _(e) {
      return typeof e == "string" ? f(e) : e;
    }
    function f(t) {
      var n = (e || (e = r("URIBase"))).tryParse(
        t,
        s || (s = r("PHPQuerySerializer")),
      );
      return n ? new (u || (u = r("URI")))(n) : null;
    }
    ((l.isAppInstall = c),
      (l.isCanvasLink = d),
      (l.isGameroomURL = m),
      (l.isFacebookDesktopURL = p),
      (l.safeParseURI = _),
      (l.tryParseURI = f));
  },
  98,
);
