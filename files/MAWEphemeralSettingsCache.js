__d(
  "MAWEphemeralSettingsCache",
  ["qex"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = new Map();
    function s() {
      var e;
      return (e = r("qex")._("821")) != null ? e : !1;
    }
    function u(t, n) {
      e.set(t, n);
    }
    function c(t) {
      return e.get(t);
    }
    ((l.ephemeralSettingMigrationEnabled = s),
      (l.setEphemeralSettingCache = u),
      (l.getEphemeralSettingCache = c));
  },
  98,
);
