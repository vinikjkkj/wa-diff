__d(
  "AdsPlacementAdBreaksCopyStrings",
  ["fbt", "GeoLink.react", "react"],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u = e || (e = o("react"));
    function c() {
      var e = "https://www.facebook.com/business/help/1739644726781076";
      return s._(/*BTDS*/ "", [
        s._param("newline", u.jsx("br", {})),
        s._implicitParam(
          "=m2",
          u.jsx(r("GeoLink.react"), { href: e, children: s._(/*BTDS*/ "") }),
        ),
      ]);
    }
    c.displayName = c.name + " [from " + i.id + "]";
    function d() {
      var e = "/adsmanager/manage/advertising_settings/account_control";
      return s._(/*BTDS*/ "", [
        s._implicitParam(
          "=m1",
          u.jsx(r("GeoLink.react"), { href: e, children: s._(/*BTDS*/ "") }),
        ),
      ]);
    }
    ((d.displayName = d.name + " [from " + i.id + "]"),
      (l.getAdBreaksPlacementHeaderTooltipText = c),
      (l.getAdBreaksPlacementFieldDisabledTooltipText = d));
  },
  226,
);
