__d(
  "WAWebWamBeaconing",
  ["InsecureRandom", "WATimeUtils", "WAWebUserPrefsGeneral"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t = o("WAWebUserPrefsGeneral").getWamBeaconingSettings(),
        n = t.find(function (t) {
          return t.key === e;
        }),
        a = null;
      if (n == null || s(n.ts)) {
        var i = o("WATimeUtils").unixTime(),
          l = r("InsecureRandom").random() <= 0.01,
          u = { key: e, ts: i, value: l ? 1 : null };
        (n == null ? t.push(u) : ((n.value = u.value), (n.ts = i)),
          (a = u.value));
      } else {
        if (n.value == null) return null;
        a = ++n.value;
      }
      return (o("WAWebUserPrefsGeneral").setWamBeaconingSettings(t), a);
    }
    function s(e) {
      var t = Math.floor(
          o("WATimeUtils").unixTime() / o("WATimeUtils").DAY_SECONDS,
        ),
        n = Math.floor(e / o("WATimeUtils").DAY_SECONDS);
      return t !== n;
    }
    l.maybeGetEventSequenceNumber = e;
  },
  98,
);
