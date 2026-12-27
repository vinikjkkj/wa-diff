__d(
  "S2SErrorCodes",
  ["fbt", "GeoLink.react", "react"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react")),
      c = {
        ADS_SERVER_SIDE_API__NEED_PIXEL_EDIT_PERMISSION: 2804046,
        CONVERSIONS_API__NO_EMAIL_FOR_BUSINESS: 3151005,
        CONVERSIONS_API__NOT_BUSINESS_ADMIN: 3151002,
        CONVERSIONS_API__NOT_BUSINESS_ADMIN_OR_DEVELOPER: 3151003,
        CONVERSIONS_API__NOT_BUSINESS_PIXEL: 3151001,
        CONVERSIONS_API__TECHNICAL_ERROR_IN_TOKEN_GENERATION: 3151004,
        CONVERSIONS_API__USER_IS_BANHAMMERED: 3151010,
        CONVERSIONS_API__VIOLATION_ENFORCEMENT_IN_TOKEN_GENERATION: 3151008,
      },
      d = function (t, n, r) {
        return m(t.code, n);
      },
      m = function (t, n) {
        return c.CONVERSIONS_API__VIOLATION_ENFORCEMENT_IN_TOKEN_GENERATION ===
          t
          ? s._(/*BTDS*/ "", [
              s._implicitParam(
                "=m1",
                u.jsx(r("GeoLink.react"), {
                  href: "https://developers.facebook.com/docs/development/terms-and-policies/enforcement",
                  onClick: function () {
                    return n == null
                      ? void 0
                      : n
                          .scope(
                            "BUSINESS_BANHAMMERED_LEARN_ABOUT_ENFORCEMENT_LINK",
                          )
                          .logClick();
                  },
                  target: "_blank",
                  children: s._(/*BTDS*/ ""),
                }),
              ),
              s._implicitParam(
                "=m3",
                u.jsx(r("GeoLink.react"), {
                  href: "https://developers.facebook.com/appeal",
                  onClick: function () {
                    return n == null
                      ? void 0
                      : n.scope("BUSINESS_BANHAMMERED_APPEAL_LINK").logClick();
                  },
                  target: "_blank",
                  children: s._(/*BTDS*/ ""),
                }),
              ),
            ])
          : c.CONVERSIONS_API__USER_IS_BANHAMMERED === t
            ? s._(/*BTDS*/ "", [
                s._implicitParam(
                  "=m1",
                  u.jsx(r("GeoLink.react"), {
                    href: "https://www.facebook.com/accountquality",
                    onClick: function () {
                      return n == null
                        ? void 0
                        : n.scope("USER_BANHAMMERED_APPEAL_LINK").logClick();
                    },
                    target: "_blank",
                    children: s._(/*BTDS*/ ""),
                  }),
                ),
              ])
            : c.CONVERSIONS_API__TECHNICAL_ERROR_IN_TOKEN_GENERATION === t
              ? s._(/*BTDS*/ "", [
                  s._implicitParam(
                    "=m1",
                    u.jsx(r("GeoLink.react"), {
                      href: "https://developers.facebook.com/docs/marketing-api/conversions-api/get-started",
                      onClick: function () {
                        return n == null
                          ? void 0
                          : n
                              .scope("ACCESS_TOKEN_GENERATION_HELP_LINK")
                              .logClick();
                      },
                      target: "_blank",
                      children: s._(/*BTDS*/ ""),
                    }),
                  ),
                ])
              : s._(/*BTDS*/ "", [
                  s._implicitParam(
                    "=m1",
                    u.jsx(r("GeoLink.react"), {
                      href: "https://developers.facebook.com/docs/marketing-api/conversions-api/get-started",
                      onClick: function () {
                        return n == null
                          ? void 0
                          : n
                              .scope("ACCESS_TOKEN_GENERATION_HELP_LINK")
                              .logClick();
                      },
                      target: "_blank",
                      children: s._(/*BTDS*/ ""),
                    }),
                  ),
                ]);
      };
    ((l.errorCode = c),
      (l.getAccessTokenErrorMessage = d),
      (l.getAccessTokenErrorMessageFromCode = m));
  },
  226,
);
