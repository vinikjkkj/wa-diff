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
    var e,
      s,
      u,
      c = {
        decodeComponent: (u || (u = o("PHPQuerySerializer"))).decodeComponent,
        deserialize: u.deserialize,
        encodeComponent: u.encodeComponent,
        serialize: u.serialize,
      };
    function d(e) {
      return (
        e === r("AdsAPIObjectives").APP_INSTALLS ||
        e === r("AdsAPIObjectives").MOBILE_APP_INSTALLS ||
        e === r("AdsAPIObjectives").CANVAS_APP_INSTALLS
      );
    }
    function m(e) {
      if (e == null) return !1;
      var t = f(e);
      return !!t && r("isCanvasAppURI")(t);
    }
    function p(e) {
      if (e == null) return !1;
      var t = f(e);
      return (
        !!t && r("isFacebookURI")(t) && t.getPath() === "/gameroom_ad_target"
      );
    }
    function _(e) {
      return e == null ? !1 : m(e) || p(e);
    }
    function f(e) {
      return typeof e == "string" ? g(e) : e;
    }
    function g(t) {
      var n = (e || (e = r("URIBase"))).tryParse(t, c);
      return n ? new (s || (s = r("URI")))(n) : null;
    }
    ((l.isAppInstall = d),
      (l.isCanvasLink = m),
      (l.isGameroomURL = p),
      (l.isFacebookDesktopURL = _),
      (l.safeParseURI = f),
      (l.tryParseURI = g));
  },
  98,
);
