__d(
  "canSeeUnifiedPageSettingsV2",
  ["BizKitConfigDynamicFields", "canSeeIGLoginSettingsPhase3"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      return o("BizKitConfigDynamicFields").is_ig_login
        ? o("canSeeIGLoginSettingsPhase3").canSeeIGLoginSettingsPhase3()
        : !0;
    }
    l.canSeeUnifiedPageSettingsV2 = e;
  },
  98,
);
