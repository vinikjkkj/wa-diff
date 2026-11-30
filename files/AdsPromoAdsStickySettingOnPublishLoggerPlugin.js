__d(
  "AdsPromoAdsStickySettingOnPublishLoggerPlugin",
  [
    "AdsAdgroupDraftFragmentStore",
    "AdsPromoAdsStickySettingGKStore",
    "AdsPromoAdsStickySettingPublishStash",
    "AdsUEditorAdgroupPromoAdMutatorStoreUtils",
    "gkx",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t,
        n,
        a,
        i = r("AdsAdgroupDraftFragmentStore").isNew(e),
        l = r("gkx")("29422");
      if (!(!i && !l)) {
        var s = i ? null : r("AdsPromoAdsStickySettingGKStore").get(e);
        if (!(!i && (s == null || !s.hasValue() || s.hasError()))) {
          var u = i
              ? o(
                  "AdsUEditorAdgroupPromoAdMutatorStoreUtils",
                ).isPromoAdsAlwaysOnByAdgroupId(e, !1)
              : (s == null || (t = s.getValue()) == null
                  ? void 0
                  : t.is_always_on_enabled_promo) === !0,
            c = i
              ? o(
                  "AdsUEditorAdgroupPromoAdMutatorStoreUtils",
                ).isEmailCaptureAlwaysOnByAdgroupId(e, !1)
              : (s == null || (n = s.getValue()) == null
                  ? void 0
                  : n.is_always_on_enabled_email) === !0;
          if (!(i && !u && !c)) {
            var d =
              l && (u || c)
                ? o(
                    "AdsUEditorAdgroupPromoAdMutatorStoreUtils",
                  ).getResolvedCatalogIdByAdgroupId(e)
                : null;
            if (!(l && d != null && (!d.hasValue() || d.hasError()))) {
              var m = d == null || (a = d.getValue()) == null ? void 0 : a.id;
              (l && (u || c) && m == null) ||
                o("AdsPromoAdsStickySettingPublishStash").stashAlwaysOnFields(
                  String(e),
                  {
                    email: c,
                    productCatalogEmailId: l ? (c ? m : null) : void 0,
                    productCatalogPromoId: l ? (u ? m : null) : void 0,
                    promo: u,
                  },
                  i,
                );
            }
          }
        }
      }
    }
    var s = {
        log: function (n) {
          try {
            o("AdsPromoAdsStickySettingPublishStash").clearStash();
            var t = n.selection;
            if (t == null) return;
            var r = t.get("ad");
            if (r == null || r.size === 0) return;
            r.forEach(function (t) {
              e(t);
            });
          } catch (e) {
            o("AdsPromoAdsStickySettingPublishStash").clearStash();
          }
        },
      },
      u = s;
    l.default = u;
  },
  98,
);
