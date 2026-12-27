__d(
  "PlatformVersioning",
  ["invariant", "PlatformVersions", "StrSet", "getObjectValues"],
  function (t, n, r, o, a, i, l, s) {
    var e = new (r("StrSet"))(
        r("getObjectValues")(r("PlatformVersions").versions),
      ),
      u = location.pathname,
      c = u.substring(1, u.indexOf("/", 1)),
      d = e.contains(c) ? c : r("PlatformVersions").versions.UNVERSIONED;
    function m(t, n) {
      if (n === r("PlatformVersions").versions.UNVERSIONED) return t;
      e.contains(n) || s(0, 3769);
      var o = t.indexOf("/") !== 0 ? "/" + t : t;
      return "/" + n + o;
    }
    function p() {
      return r("PlatformVersions").LATEST;
    }
    function _() {
      return r("PlatformVersions").LATEST_LAUNCHED;
    }
    function f(e) {
      return e.setPath(m(e.getPath(), d));
    }
    function g(e) {
      return m(e, d);
    }
    function h(t) {
      return e.contains(t.substring(1, t.indexOf("/", 1)))
        ? t.substring(t.indexOf("/", 1))
        : t;
    }
    var y = {
        addVersionToPath: m,
        getLatestVersion: p,
        getLatestLaunchedVersion: _,
        versionAwareURI: f,
        versionAwarePath: g,
        getUnversionedPath: h,
      },
      C = y;
    l.default = C;
  },
  98,
);
