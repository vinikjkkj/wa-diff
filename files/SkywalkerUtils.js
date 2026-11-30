__d(
  "SkywalkerUtils",
  ["CurrentLocale", "RTISubscriptionManagerConfig"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t = e || {};
      if (
        ((t.locale = r("CurrentLocale").get()),
        r("RTISubscriptionManagerConfig").assimilator)
      ) {
        var n = r("RTISubscriptionManagerConfig").assimilator;
        (n.tierType != null && (t.tierType = n.tierType),
          n.sandboxIP != null &&
            n.sandboxPort != null &&
            n.sandboxHostname != null &&
            ((t.sandboxIP = n.sandboxIP),
            (t.sandboxPort = n.sandboxPort),
            (t.sandboxHostname = n.sandboxHostname)));
      }
      return t;
    }
    l.patchContext = e;
  },
  98,
);
