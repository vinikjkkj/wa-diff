__d(
  "AdsAdvertiserProfileGoToAdvertisingSettingsLinkUtils",
  [
    "AdsAdvertiserProfileAdvertisingSettingsLogger",
    "AdsManagerConstURIUtils",
    "GeoLink.react",
    "URI",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = s || (s = o("react")),
      c = "manage/advertising_settings";
    function d(t) {
      var n,
        a = t.adAccountID,
        i = t.businessID,
        l = t.gridWidgetGroup,
        s = t.navEntryPoint,
        u = o("AdsManagerConstURIUtils")
          .getAdsManagerURI("ads_manager", s, {
            act: a != null ? a : void 0,
            business_id: i != null ? i : void 0,
          })
          .stripTrailingSlash(),
        d = new (e || (e = r("URI")))(
          u == null
            ? void 0
            : u.setPath(
                u.getPath() +
                  "/" +
                  c +
                  "/" +
                  ((n = l == null ? void 0 : l.toLowerCase()) != null ? n : ""),
              ),
        ).setSubdomain(e.getRequestURI().getSubdomain());
      return d;
    }
    function m(e) {
      var t = e.adAccountID,
        n = e.entryPoint,
        a = e.eventCategory,
        i = e.gridWidgetGroup,
        l = e.isEnabled,
        s = e.linkText,
        c = e.navEntryPoint,
        m = e.objective,
        p = d({ adAccountID: t, gridWidgetGroup: i, navEntryPoint: c });
      return u.jsx(r("GeoLink.react"), {
        href: p,
        onClick: function () {
          return o(
            "AdsAdvertiserProfileAdvertisingSettingsLogger",
          ).logAdvertisingSettingsDetailedPageEntry({
            navEntryPoint: c,
            eventCategory: a,
            gridWidgetGroup: i,
            entryPoint: n,
            isEnabled: l,
            objective: m,
          });
        },
        target: "_blank",
        children: s,
      });
    }
    ((m.displayName = m.name + " [from " + i.id + "]"),
      (l.getAdvertisingSettingsLink = d),
      (l.GoToAdvertisingSettingsLink = m));
  },
  98,
);
