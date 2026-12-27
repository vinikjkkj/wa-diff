__d(
  "AdsPermissionNotificationLastDeliveryDateProviderPlugin",
  ["AdsPermissionsFrameworkDataManager", "loadObjectMapProvider"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "_",
      s = {
        initialState: r("loadObjectMapProvider").keyed(
          o("AdsPermissionsFrameworkDataManager").fetchPermissionStatus,
          function (t) {
            var n = t.ad_account_id,
              r = t.error_code,
              o = t.notification_substate,
              a = t.page_id;
            return [n, r, o, a].join(e);
          },
        ),
      },
      u = s;
    l.default = u;
  },
  98,
);
