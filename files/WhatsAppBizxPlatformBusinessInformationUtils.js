__d(
  "WhatsAppBizxPlatformBusinessInformationUtils",
  [
    "RelayHooks",
    "WhatsAppBizxPlatformBusinessInformationUtils_profile.graphql",
    "WhatsAppBizxPlatformMetaBusinessUtils",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s =
        e !== void 0
          ? e
          : (e = n(
              "WhatsAppBizxPlatformBusinessInformationUtils_profile.graphql",
            )),
      u = new Set(
        ["pending", "verified", "rejected"].map(function (e) {
          return e.toUpperCase();
        }),
      );
    function c(e, t, n, r) {
      var o,
        a,
        i,
        l,
        s,
        c,
        d = e.address,
        m = e.canEditScreeningFields,
        p = e.email,
        _ = e.isOnlineGamblingLicenseVerificationCompleted,
        f = e.legalName,
        g = e.verificationStatus,
        h = e.website,
        y = {};
      if (d != null) {
        var C = d.city,
          b = d.country,
          v = d.postalCode,
          S = d.state,
          R = d.street1,
          L = d.street2;
        y = {
          city: C,
          state: S,
          street1: R,
          street2: L,
          country: b,
          postalCode: v,
        };
      }
      var E = !u.has(
        (o = g == null ? void 0 : g.toUpperCase()) != null ? o : "",
      );
      return {
        id: t,
        legalName: f,
        address: y,
        website: h,
        email: p,
        verificationStatus: g,
        canEditScreeningFields: !!m,
        canEditVerificationFields: E,
        isOnlineGamblingLicenseVerificationCompleted: _,
        experiments: {
          isEnabledForBPS: r
            ? !0
            : (a =
                  e == null || (i = e.business) == null
                    ? void 0
                    : i.is_gk_enabled_bps) != null
              ? a
              : void 0,
          isEnabledForMBSSplitSave:
            e.is_mbs_paid_messaging_split_save_enabled === !0,
          isEnabledForCoexPartnerPMACreation:
            (l =
              e == null || (s = e.business) == null
                ? void 0
                : s.is_gk_enabled_coex_partner_pma_creation) != null
              ? l
              : void 0,
          isCoexPartnerPMAEvaluationRequested: n,
          isEnabledForWameMigration:
            (e == null || (c = e.business) == null
              ? void 0
              : c.is_gk_enabled_wame_migration) === !0,
        },
      };
    }
    function d(e, t, n, r, a) {
      var i, l;
      a === void 0 && (a = !1);
      var u = o("RelayHooks").readInlineData(s, e);
      if (u != null) {
        var d =
            r &&
            ((i = u.business) == null
              ? void 0
              : i.is_gk_enabled_coex_partner_pma_creation) == null,
          m =
            r &&
            n &&
            ((l = u.business) == null ? void 0 : l.is_gk_enabled_bps) == null;
        if (d || m)
          throw o(
            "WhatsAppBizxPlatformMetaBusinessUtils",
          ).reportCoexPartnerPMAEvaluationMissing(t, d, m);
        return c(u, t, r && n, a);
      }
    }
    l.parseBusinessInformationOrThrow = d;
  },
  98,
);
