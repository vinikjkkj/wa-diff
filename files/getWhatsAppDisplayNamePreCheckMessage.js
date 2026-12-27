__d(
  "getWhatsAppDisplayNamePreCheckMessage",
  [
    "fbt",
    "GeoLink.react",
    "XBizWebCometBizSuiteSettingsBusinessInfoControllerRouteBuilder",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react"));
    function c(e, t) {
      var n =
        t == null
          ? null
          : r("XBizWebCometBizSuiteSettingsBusinessInfoControllerRouteBuilder")
              .buildUri({
                business_id: t,
                nav_ref: "whatsapp_display_name_pre_check_website_link",
              })
              .toString();
      return e === "NAME_NOT_RELATED"
        ? s._(/*BTDS*/ "")
        : e === "NOT_CONSISTENT_WITH_LEGAL_NAME"
          ? s._(/*BTDS*/ "")
          : e === "WEBSITE_UNREACHABLE"
            ? m(n)
            : e === "NO_WEBSITE"
              ? d(n)
              : e === "NOT_CONSISTENT_WITH_WEBSITE"
                ? s._(/*BTDS*/ "")
                : e === "NO_ONLINE_RELATIONSHIP"
                  ? s._(/*BTDS*/ "")
                  : e === "COULD_NOT_VERIFY"
                    ? s._(/*BTDS*/ "")
                    : null;
    }
    function d(e) {
      return e == null
        ? s._(/*BTDS*/ "")
        : s._(/*BTDS*/ "", [
            s._implicitParam(
              "=m2",
              u.jsx(r("GeoLink.react"), {
                "data-testid": void 0,
                href: e,
                target: "_blank",
                children: s._(/*BTDS*/ ""),
              }),
            ),
          ]);
    }
    d.displayName = d.name + " [from " + i.id + "]";
    function m(e) {
      return e == null
        ? s._(/*BTDS*/ "")
        : s._(/*BTDS*/ "", [
            s._implicitParam(
              "=m2",
              u.jsx(r("GeoLink.react"), {
                "data-testid": void 0,
                href: e,
                target: "_blank",
                children: s._(/*BTDS*/ ""),
              }),
            ),
          ]);
    }
    ((m.displayName = m.name + " [from " + i.id + "]"), (l.default = c));
  },
  226,
);
