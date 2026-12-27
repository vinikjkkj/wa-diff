__d(
  "WhatsAppBizxPlatformWameTerminologyFbts",
  ["fbt", "WhatsAppBizxPlatformComponentFbts", "react"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react")),
      c = s._(/*BTDS*/ ""),
      d = function (t) {
        return (
          t === void 0 && (t = !1),
          t
            ? c
            : o("WhatsAppBizxPlatformComponentFbts")
                .WHATSAPP_ACCOUNT_NAME_LABEL_TEXT
        );
      },
      m = function (t, n) {
        return s._(/*BTDS*/ "", [
          s._param(
            "Learn more link",
            u.jsx(n, {
              href: o("WhatsAppBizxPlatformComponentFbts")
                .PHONE_MIGRATION_DOC_LINK,
              children: s._(/*BTDS*/ ""),
            }),
          ),
          s._implicitParam(
            "=m2",
            u.jsx("strong", {
              children: s._(/*BTDS*/ "", [
                s._param("Name of the Business Solution Provider (BSP)", t),
              ]),
            }),
          ),
        ]);
      },
      p = function (t) {
        return s._(/*BTDS*/ "", [
          s._implicitParam(
            "=m2",
            u.jsx("strong", {
              children: s._(/*BTDS*/ "", [
                s._param("Name of the destination partner", t),
              ]),
            }),
          ),
        ]);
      },
      _ = function (t, n) {
        return s._(/*BTDS*/ "", [
          s._param("Embedded signup phone migration", m(t, n)),
          s._implicitParam(
            "=m1",
            u.jsx("p", {
              children: s._(/*BTDS*/ "", [
                s._implicitParam(
                  "=m2",
                  u.jsx("strong", {
                    children: s._(/*BTDS*/ "", [
                      s._param(
                        "next button label",
                        o("WhatsAppBizxPlatformComponentFbts").NEXT,
                      ),
                    ]),
                  }),
                ),
              ]),
            }),
          ),
        ]);
      };
    ((l.getWhatsAppAccountNameLabel = d),
      (l.wamePhoneMigrationAllowedNotice = m),
      (l.wamePhoneMigrationAllowedNoticeForPartnerMigration = p),
      (l.wamePhoneMigrationAllowedNoticeOtpSkip = _));
  },
  226,
);
