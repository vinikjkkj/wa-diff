__d(
  "hasRenderableMAIBAGeoCampaignPlan",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e) {
      var t;
      if (e == null || !e.includes("MAIBAContentComponentCampaignPlan"))
        return !1;
      var n;
      try {
        n = JSON.parse(e);
      } catch (e) {
        return !1;
      }
      var r =
        n != null && typeof n == "object"
          ? (t = n.layout) == null
            ? void 0
            : t.sections
          : null;
      return (
        Array.isArray(r) &&
        r.some(function (e) {
          return (
            Array.isArray(e == null ? void 0 : e.blocks) &&
            e.blocks.some(function (e) {
              if (
                (e == null ? void 0 : e.type) !==
                "MAIBAContentComponentCampaignPlan"
              )
                return !1;
              var t = e.properties,
                n = t != null && typeof t == "object" ? t.campaigns : null;
              if (typeof n != "string") return !1;
              try {
                var r = JSON.parse(n);
                return Array.isArray(r) && r.length > 0;
              } catch (e) {
                return !1;
              }
            })
          );
        })
      );
    }
    i.default = e;
  },
  66,
);
