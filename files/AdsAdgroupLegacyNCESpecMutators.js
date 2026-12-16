__d(
  "AdsAdgroupLegacyNCESpecMutators",
  [
    "AdCreativeDestinationGuidancesApplied",
    "AdsAdgroupRecordAccessors",
    "AdsMutators",
    "AgenticCheckoutAdsUtils",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t = r("AdsAdgroupRecordAccessors").creative.destination_spec
          .native_commerce_experience,
        n =
          t.shop.enroll_status.get(e) != null ||
          r(
            "AdsAdgroupRecordAccessors",
          ).creative.destination_spec.destination_type.get(e) ===
            "WEBSITE_AND_SHOP",
        a =
          t.product_browsing.get(e) != null ? t.product_browsing.delete(e) : e;
      return (
        n &&
          (a = o("AdsMutators").chain(
            s,
            t.shop.enroll_status.set("OPT_OUT"),
            t.shop.action_metadata.type.set("MANUAL"),
          )(a)),
        a
      );
    }
    function s(e) {
      var t, n;
      if (
        r(
          "AdsAdgroupRecordAccessors",
        ).creative.destination_spec.destination_type.get(e) !==
        "WEBSITE_AND_SHOP"
      )
        return e;
      var a = r(
        "AdsAdgroupRecordAccessors",
      ).creative.destination_spec.destination_type.delete(e);
      if (
        ((t = a.creative) == null || (t = t.destination_spec) == null
          ? void 0
          : t.guidance_metadata) != null
      ) {
        var i = r(
          "AdsAdgroupRecordAccessors",
        ).creative.destination_spec.guidance_metadata.guidances_applied.get(a);
        if (i != null) {
          var l = new Set(
              Object.values(r("AdCreativeDestinationGuidancesApplied")),
            ),
            s = i.filter(function (e) {
              return !l.has(e);
            });
          a = r(
            "AdsAdgroupRecordAccessors",
          ).creative.destination_spec.guidance_metadata.guidances_applied.set(
            s,
            a,
          );
        }
      }
      return (
        (a = o("AgenticCheckoutAdsUtils").clearAgenticCheckoutIfIneligible(a)),
        (n = a.creative) != null &&
        (n = n.destination_spec) != null &&
        n.isEmpty()
          ? r("AdsAdgroupRecordAccessors").creative.destination_spec.delete(a)
          : a
      );
    }
    ((l.clearLegacyNCESpecs = e), (l.setSAOffOptOut = s));
  },
  98,
);
