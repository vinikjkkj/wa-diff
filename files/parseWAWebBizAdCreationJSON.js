__d(
  "parseWAWebBizAdCreationJSON",
  ["FBLogger"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      try {
        return JSON.parse(e);
      } catch (e) {
        return (
          r("FBLogger")("wa_ctwa_web").mustfix(
            "Failed to parse Native Ads targeting JSON",
          ),
          t
        );
      }
    }
    l.default = e;
  },
  98,
);
