__d(
  "ads-mobile-platforms",
  [
    "fbt",
    "AdsMobileDeviceTypes",
    "AdsTargetingDevicesAccessor",
    "StrSet",
    "isFalsey",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = /(.*)_ver_(.*)/,
      c = [
        {
          name: s._(/*BTDS*/ ""),
          id: (e = r("AdsMobileDeviceTypes")).ANDROID_SMARTPHONE,
        },
        { name: s._(/*BTDS*/ ""), id: e.ANDROID_TABLET },
      ],
      d = new (r("StrSet"))(
        c.map(function (e) {
          return e.id;
        }),
      ),
      m = [
        { name: s._(/*BTDS*/ ""), id: e.IPHONE },
        { name: s._(/*BTDS*/ ""), id: e.IPOD },
        { name: s._(/*BTDS*/ ""), id: e.IPAD },
      ],
      p = new (r("StrSet"))(
        m.map(function (e) {
          return e.id;
        }),
      );
    function _(e) {
      return e == null
        ? !1
        : p.contains(e) || o("AdsTargetingDevicesAccessor").isIOSDevice(e);
    }
    function f(e) {
      return e == null
        ? !1
        : d.contains(e) || o("AdsTargetingDevicesAccessor").isAndroidDevice(e);
    }
    function g(e) {
      var t = Array.isArray(e) ? e[0] : e;
      if (r("isFalsey")(t)) return { os: null, version: null };
      var n = t.match(u);
      return n && n.length > 2
        ? { os: n[1], version: n[2] }
        : { os: t, version: null };
    }
    ((l.isIosDevice = _), (l.isAndroidDevice = f), (l.splitOSVersion = g));
  },
  226,
);
