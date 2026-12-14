__d(
  "MAIBACoreSurfacesUtils",
  ["gkx"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      return e === "maiba_on_bsh"
        ? t
          ? r("gkx")("15070")
          : r("gkx")("15468")
        : e === "maiba_on_creator_marketing_hub"
          ? t
            ? r("gkx")("6096")
            : r("gkx")("6139")
          : e === "maiba_bhc_home"
            ? t
              ? r("gkx")("10351")
              : r("gkx")("16474")
            : e === "maiba_direct_support_platform_rollout"
              ? t
                ? r("gkx")("15832")
                : r("gkx")("15837")
              : e === "maiba_fb_lwi"
                ? t
                  ? r("gkx")("761")
                  : r("gkx")("16530")
                : null;
    }
    l.checkMaibaCoreSurfaceGK = e;
  },
  98,
);
