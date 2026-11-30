__d(
  "catalogGetWarningMessageAboutFacebookEmployeeNotInIntern",
  [
    "fbt",
    "CatalogBusinessEventsLoggerHelper",
    "CatalogGeoLink.react",
    "CatalogShowWarningMessageAboutEmployeeNotInIntern",
    "URI",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u,
      c = u || (u = o("react"));
    function d() {
      if (!r("CatalogShowWarningMessageAboutEmployeeNotInIntern").should_show)
        return null;
      var t = new (e || (e = r("URI")))(window.location.href);
      return (
        t.setDomain("business.intern.facebook.com"),
        s._(/*BTDS*/ "", [
          s._param(
            "word intern in a link",
            c.jsx(r("CatalogGeoLink.react"), {
              href: t.toString(),
              onClick: function () {
                r("CatalogBusinessEventsLoggerHelper")
                  .getEmployeeOnlyLogger()
                  .setEvent("employee_only_user_not_in_intern_warning_click")
                  .log();
              },
              children: s._(/*BTDS*/ ""),
            }),
          ),
          s._param(
            "link",
            c.jsx(r("CatalogGeoLink.react"), {
              href: "https://fb.workplace.com/groups/catalogfyi/permalink/4387129414668973/",
              children: s._(/*BTDS*/ ""),
            }),
          ),
        ])
      );
    }
    ((d.displayName = d.name + " [from " + i.id + "]"), (l.default = d));
  },
  226,
);
