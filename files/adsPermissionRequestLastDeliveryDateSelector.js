__d(
  "adsPermissionRequestLastDeliveryDateSelector",
  [
    "AdsAccountStore",
    "AdsPermissionNotificationLastDeliveryDateProvider",
    "LoadObject",
    "adsCreateSelector",
    "adsCreateStoreSelector",
    "isTruthy",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("adsCreateSelector")(
        [
          r("AdsAccountStore").getSelectedAccountID,
          r(
            "AdsPermissionNotificationLastDeliveryDateProvider",
          ).toFluxSelector(),
          r("adsCreateStoreSelector")(
            [],
            function (t) {
              return t;
            },
            { name: i.id },
          ),
        ],
        function (t, n, o) {
          var e = o.business_id,
            a = o.error_code,
            l = o.isAdmin,
            s = o.notification_substate,
            u = o.page_id;
          return t == null || r("isTruthy")(l)
            ? r("LoadObject").withValue(
                { date: null },
                { creatorModuleID: i.id },
              )
            : n.get({
                ad_account_id: t,
                error_code: a,
                notification_substate: s,
                page_id: u,
                business_id: e,
              });
        },
        { name: i.id + ".adsPermissionRequestLastDeliveryDateSelector" },
      ),
      s = e;
    l.default = s;
  },
  98,
);
