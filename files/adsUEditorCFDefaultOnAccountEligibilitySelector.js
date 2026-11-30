__d(
  "adsUEditorCFDefaultOnAccountEligibilitySelector",
  [
    "AdsAccountSettingsIdProvider",
    "AdsCreativeFlexGKCheckUtils",
    "AdsInterfacesLogger",
    "adsCreateSelector",
    "adsCreativeFlexStickyOptInSelector",
    "adsUserSettingsSelector",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("adsCreateSelector")(
        [
          o("adsCreativeFlexStickyOptInSelector")
            .adsCreativeFlexStickyOptInSelector,
          r("AdsAccountSettingsIdProvider").toFluxSelector(),
          o("adsUserSettingsSelector").adsUserSettingsSelector,
        ],
        function (t, n, a) {
          if (o("AdsCreativeFlexGKCheckUtils").isEligibleForSBGDefaultOn()) {
            var e = o(
              "AdsCreativeFlexGKCheckUtils",
            ).getCreativeFlexOptOutStickyThreshold();
            if (e > 0) {
              var i,
                l,
                s = n != null ? a(n).getValue() : null,
                u = s == null ? void 0 : s.creative_flex_opt_in_status,
                c =
                  (i = s == null ? void 0 : s.creative_flex_opt_out_count) !=
                  null
                    ? i
                    : 0,
                d = u === "OPTED_OUT" && c >= e;
              if (
                (r("AdsInterfacesLogger").log({
                  eventName: "creative_flex_sbg_sticky_strike_gate",
                  data:
                    ((l = {}),
                    (l.status = d ? "blocked" : "allowed"),
                    (l.source = u != null ? u : "undefined"),
                    (l.old_value = String(c)),
                    (l.new_value = String(e)),
                    (l.metadata = "sbg:true,new_sbg:false"),
                    l),
                }),
                d)
              )
                return !1;
            }
            return !0;
          }
          var m = t.getValue();
          return m ? m() : !1;
        },
        { name: i.id + ".adsUEditorCFDefaultOnAccountEligibilitySelector" },
      ),
      s = e;
    l.default = s;
  },
  98,
);
