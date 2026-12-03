__d(
  "WAWebJoinGroupContextGatingUtils",
  ["WAWebABProps"],
  function (t, n, r, o, a, i, l) {
    var e = 1;
    function s() {
      return o("WAWebABProps").getABPropConfigValue(
        "enable_join_group_context_non_auto_expose",
      );
    }
    function u() {
      return (
        o("WAWebABProps").getABPropConfigValue("enable_join_group_context") ===
        e
      );
    }
    ((l.isJoinGroupContextEnabled = s), (l.isJoinGroupContextUiEnabled = u));
  },
  98,
);
