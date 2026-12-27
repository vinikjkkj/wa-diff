__d(
  "WhatsAppBizxPlatformPhoneMigrationNotice",
  [
    "fbt",
    "BizMsgPlatformUriBuilders",
    "GeoLink.react",
    "WhatsAppBizxPlatformComponentFbts",
    "WhatsAppBizxPlatformWameTerminologyFbts",
    "WhatsAppBizxPlatformXplatGeoLink",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react")),
      c = function (t) {
        var e = t.adsManager,
          n = t.isEnabledForBPS,
          a = t.isPartnerMigration,
          i = t.partnerBusinessName,
          l = t.skipOtp;
        return e === !0
          ? o(
              "WhatsAppBizxPlatformComponentFbts",
            ).waAdsManagerPhoneMigrationAllowedNotice(
              r("WhatsAppBizxPlatformXplatGeoLink"),
              new (o(
                "BizMsgPlatformUriBuilders",
              ).BizMsgPlatformDeveloperDocumentationUriBuilder)(
                "whatsapp/business-management-api/guides/migrate-phone-to-different-waba/",
              )
                .build()
                .toString(),
            )
          : l === !0
            ? a === !0
              ? n === !0
                ? o(
                    "WhatsAppBizxPlatformWameTerminologyFbts",
                  ).wamePhoneMigrationAllowedNoticeForPartnerMigration(i)
                : o(
                    "WhatsAppBizxPlatformComponentFbts",
                  ).waPhoneMigrationAllowedNoticeOtpSkipForPartnerMigration(i)
              : n === !0
                ? o(
                    "WhatsAppBizxPlatformWameTerminologyFbts",
                  ).wamePhoneMigrationAllowedNoticeOtpSkip(
                    i,
                    r("WhatsAppBizxPlatformXplatGeoLink"),
                  )
                : o(
                    "WhatsAppBizxPlatformComponentFbts",
                  ).waPhoneMigrationAllowedNoticeOtpSkip(
                    i,
                    r("WhatsAppBizxPlatformXplatGeoLink"),
                  )
            : n === !0
              ? o(
                  "WhatsAppBizxPlatformWameTerminologyFbts",
                ).wamePhoneMigrationAllowedNotice(
                  i,
                  r("WhatsAppBizxPlatformXplatGeoLink"),
                )
              : o(
                  "WhatsAppBizxPlatformComponentFbts",
                ).waPhoneMigrationAllowedNotice(
                  i,
                  r("WhatsAppBizxPlatformXplatGeoLink"),
                );
      },
      d = function (t, n, a) {
        return (
          a === void 0 && (a = !1),
          a
            ? s._(/*BTDS*/ "", [
                s._implicitParam(
                  "=m2",
                  u.jsx(r("GeoLink.react"), {
                    target: "_blank",
                    href: new (o(
                      "BizMsgPlatformUriBuilders",
                    ).WhatsAppBusinessAccountManagerUriBuilder)({
                      businessID: t,
                      tab: "phone-numbers",
                      wabaID: n,
                    }).build(),
                    children: s._(/*BTDS*/ ""),
                  }),
                ),
              ])
            : s._(/*BTDS*/ "", [
                s._implicitParam(
                  "=m2",
                  u.jsx(r("GeoLink.react"), {
                    target: "_blank",
                    href: new (o(
                      "BizMsgPlatformUriBuilders",
                    ).WhatsAppBusinessAccountManagerUriBuilder)({
                      businessID: t,
                      tab: "phone-numbers",
                      wabaID: n,
                    }).build(),
                    children: s._(/*BTDS*/ ""),
                  }),
                ),
              ])
        );
      };
    ((l.getPhoneMigrationNotice = c), (l.getDeferredPhoneDescription = d));
  },
  226,
);
