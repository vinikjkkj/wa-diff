__d(
  "canSeeUnifiedOfflineEventSetsSettingsV2",
  ["BizKitConfigDynamicFields", "canSeeIGLoginSettingsPhase3", "qex"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t;
      if (
        (e === void 0 && (e = !1), o("BizKitConfigDynamicFields").is_ig_login)
      ) {
        var n = o("canSeeIGLoginSettingsPhase3").canSeeIGLoginSettingsPhase3();
        return (n && e && r("qex")._("5931"), n);
      }
      return (t = e ? r("qex")._("5931") : r("qex")._("5932")) != null ? t : !1;
    }
    l.canSeeUnifiedOfflineEventSetsSettingsV2 = e;
  },
  98,
);
