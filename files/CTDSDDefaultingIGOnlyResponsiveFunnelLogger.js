__d(
  "CTDSDDefaultingIGOnlyResponsiveFunnelLogger",
  [
    "ClickToMessageAdsUnifiedDefaultingFalcoEvent",
    "FBLogger",
    "ODS",
    "performanceAbsoluteNow",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = new Map(),
      c = 1e3;
    function d(t, n) {
      try {
        var a = JSON.stringify([
            n == null ? void 0 : n.adAccountID,
            n == null ? void 0 : n.source,
            n == null ? void 0 : n.pageID,
            t,
          ]),
          i = JSON.stringify([
            Math.floor((s || (s = r("performanceAbsoluteNow")))() / 6e4),
            n == null ? void 0 : n.objective,
            n == null ? void 0 : n.conversionLocation,
            n == null ? void 0 : n.extraData,
          ]);
        if (u.get(a) === i) return;
        if (u.size >= c && !u.has(a)) {
          var l = u.keys().next().value;
          l != null && u.delete(l);
        }
        if (
          (u.set(a, i),
          (e || (e = o("ODS"))).bumpEntityKey(
            7194,
            "ctd_defaulting_client",
            "sd_ig_only_responsive." + t,
          ),
          (n == null ? void 0 : n.adAccountID) == null || n.adAccountID === "")
        ) {
          (e || (e = o("ODS"))).bumpEntityKey(
            7194,
            "ctd_defaulting_client",
            "sd_ig_only_responsive.logging_account_id_missing",
          );
          return;
        }
        r("ClickToMessageAdsUnifiedDefaultingFalcoEvent").log(function () {
          var e;
          return {
            ad_account_id: n.adAccountID,
            event: "ctd_sd_ig_only_responsive_funnel_step",
            event_info: t,
            page_id: n.pageID,
            objective: n.objective,
            extra_data: babelHelpers.extends({}, n.extraData, {
              source: n.source,
              conversion_location: (e = n.conversionLocation) != null ? e : "",
            }),
          };
        });
      } catch (e) {
        var d =
          e instanceof Error
            ? r("FBLogger")("ctd_sd_defaulting").catching(e)
            : r("FBLogger")("ctd_sd_defaulting");
        d.warn("Could not log IG-only responsive defaulting funnel step.");
      }
    }
    l.logCTDSDDefaultingIGOnlyResponsiveFunnelStep = d;
  },
  98,
);
