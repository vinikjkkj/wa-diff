__d(
  "BusinessUnverifiedEmailNoticeText",
  ["fbt", "XBusinessSettingsControllerRouteBuilder"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = s._(/*BTDS*/ ""),
      u = s._(/*BTDS*/ ""),
      c = function (t) {
        return r("XBusinessSettingsControllerRouteBuilder")
          .buildUri({
            business_id: t,
            tab: "info",
            edit_business_user_info: !0,
          })
          .toString();
      },
      d = s._(/*BTDS*/ "");
    ((l.VERIFY_EMAIL_TITLE = e),
      (l.VERIFY_EMAIL_BODY = u),
      (l.BUSINESS_SETTINGS_LINK = c),
      (l.VERIFY_EMAIL_LINK_TEXT = d));
  },
  226,
);
