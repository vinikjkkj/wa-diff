__d(
  "AdsInstagramIdentityUtils",
  [
    "AdsInstagramUserIdMigrationUtils",
    "AdsLoadStateUtils_LEGACY",
    "AdsLoadState_LEGACY",
    "igAccessAdsManagerUtils",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      var n, r, a, i;
      if (e == null) return null;
      var l = o(
          "AdsInstagramUserIdMigrationUtils",
        ).convertIGIDV2FromStrongTypeToString(t),
        s = []
          .concat(
            (n = (r = e.instagram_accounts) == null ? void 0 : r.data) != null
              ? n
              : [],
            (a =
              (i = e.page_backed_instagram_accounts) == null
                ? void 0
                : i.data) != null
              ? a
              : [],
          )
          .filter(function (e) {
            return (
              o("AdsInstagramUserIdMigrationUtils").normalizeLoadedIGID(
                e.id_v2,
              ) === l
            );
          }),
        u = new Set(
          s.map(function (e) {
            var t;
            return String((t = e.id) != null ? t : "");
          }),
        );
      return s.length === 0 || u.size > 1
        ? null
        : { id: s[0].id, id_v2: s[0].id_v2, loadState: e.loadState };
    }
    function s(t, n, r) {
      return o("AdsInstagramUserIdMigrationUtils").isSameInstagramAccount(
        { v1: t.id, v2: t.paired_id_v2 },
        n != null ? { v1: n.id, v2: n.id_v2 } : null,
        function (t) {
          return e(r, t);
        },
      );
    }
    function u(e, t, n) {
      if (!o("AdsLoadStateUtils_LEGACY").isLoaded(t)) return null;
      var a = t.page_backed_instagram_accounts,
        i = t.instagram_accounts,
        l = t.instagram_business_account;
      return (e !== !0 || n === !0) && i && i.data && i.data.length > 0
        ? i.data[0]
        : a && a.data && a.data.length > 0
          ? a.data[0]
          : l && o("igAccessAdsManagerUtils").isIGAccessParityEnabled()
            ? {
                id: l.id,
                username: l.username,
                profile_pic: l.profile_picture_url,
                is_business: l.is_business_account,
                is_private: l.is_private,
                is_professional: l.is_professional,
                is_published: !l.is_unpublished,
                is_shopping_onsite_checkout_enabled:
                  l.is_shopping_onsite_checkout_enabled,
                shopping_review_status: l.shopping_review_status,
                loadState: r("AdsLoadState_LEGACY").LOADED,
              }
            : null;
    }
    ((l.isDefaultInstagramAccountEligible = s),
      (l.getEligibleInstagramAccount = u));
  },
  98,
);
