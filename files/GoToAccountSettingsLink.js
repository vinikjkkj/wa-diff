__d(
  "GoToAccountSettingsLink",
  [
    "ASAAccountSettingLinksStrings",
    "AdsInterfacesLogger",
    "GeoLink.react",
    "URI",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = s || (s = o("react"));
    function c(t) {
      var n = t.adAccountID,
        a = t.entryPoint,
        i = t.eventCategory,
        l = t.linkText,
        s = t.navEntryPoint;
      if (n == null) return null;
      var c = new (e || (e = r("URI")))(
        "/ads/manager/account_settings/information",
      ).addQueryData("act", n);
      return u.jsx(r("GeoLink.react"), {
        href: c,
        onClick: function () {
          r("AdsInterfacesLogger").logOnce({
            eventName: "ad_account_settings_page_entry",
            eventCategory: i,
            data: {
              event_source: s,
              message: a,
              to_section: "account_settings",
              to_tool: "information",
              source: "old_ad_account_settings",
            },
          });
        },
        target: "_blank",
        children:
          l != null
            ? l
            : o("ASAAccountSettingLinksStrings").EXISTING_CUSTOMERS_NOTICE_LINK,
      });
    }
    ((c.displayName = c.name + " [from " + i.id + "]"), (l.default = c));
  },
  98,
);
