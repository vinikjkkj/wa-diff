__d(
  "WAWebBusinessHoldoutsClientVersion",
  [
    "$InternalEnum",
    "WAWebABProps",
    "WAWebBusinessHoldoutsStore",
    "WAWebUserPrefsStore",
  ],
  function (t, n, r, o, a, i, l) {
    var e = n("$InternalEnum").Mirrored(["AppliedVersion"]),
      s = 0,
      u = e.AppliedVersion,
      c,
      d = 0;
    function m() {
      var e = o("WAWebABProps").getABPropConfigValue(
        "business_holdouts_client_version",
      );
      if (c == null) {
        var t = r("WAWebUserPrefsStore").getUser(u);
        c = typeof t == "number" ? t : null;
      }
      return (
        e !== c &&
          ((e <= s || (c != null && e > c)) &&
            (o("WAWebBusinessHoldoutsStore").clearStoredBusinessHoldoutArms(),
            d++),
          (c = e),
          r("WAWebUserPrefsStore").setUser(u, e)),
        e > s
      );
    }
    function p() {
      return d;
    }
    function _() {
      ((c = null), r("WAWebUserPrefsStore").setUser(u, null));
    }
    ((l.isBusinessHoldoutsEnabled = m),
      (l.getBusinessHoldoutsClearCount = p),
      (l.resetBusinessHoldoutsClientVersionForTesting = _));
  },
  98,
);
