__d(
  "AdsPermissionNotificationLastDeliveryDateReducerPlugin",
  ["AdsAccountStore", "DateTime", "Laminar", "LoadObject", "Timezone"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        reduce: o("Laminar").withFluxSelectors(
          { adAccount: r("AdsAccountStore").getSelectedAccount },
          function (e, t, n) {
            var a,
              l = n.adAccount,
              s = (a = l.getValue()) == null ? void 0 : a.timezone_id;
            return e.set(
              t,
              r("LoadObject").withValue(
                {
                  date: r("DateTime")
                    .now(
                      s != null ? s : o("Timezone").getEnvironmentTimezoneID(),
                    )
                    .getUnixTimestampSeconds(),
                },
                { creatorModuleID: i.id },
              ),
            );
          },
        ),
      },
      s = e;
    l.default = s;
  },
  98,
);
