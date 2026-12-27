__d(
  "AdLimitsEnforcementProviderPlugin",
  [
    "AdLimitsAdLimitStatusEnum",
    "AdLimitsAdsManagerLoggingUtils",
    "AdLimitsEnforcementConstants",
    "AdLimitsSharedLoggingUtils",
    "AdLimitsStatusUtils",
    "AdsGraphAPI",
    "LoadObjectMap",
    "Promise",
    "firstx",
    "promiseDone",
    "promiseLoadObjectsFromKeys",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = {
        initialState: function (t) {
          return r("LoadObjectMap").createKeyed(
            function (e) {
              (t(function (t) {
                return t.setLoading(e);
              }),
                r("promiseDone")(
                  r("promiseLoadObjectsFromKeys")(e, u),
                  function (e) {
                    return t(function (t) {
                      return t.merge(e);
                    });
                  },
                ));
            },
            function (e) {
              return e.getStringKey();
            },
          );
        },
      };
    function u(t) {
      return o("AdsGraphAPI")
        .get(i.id)
        .object("page", t.getPageID())
        .edge("ad_limits_enforcement_data")
        .get({
          ad_account_id: t.getAdAccountID(),
          fields: o("AdLimitsEnforcementConstants").ENFORCEMENT_API_FIELDS,
        })
        .then(function (e) {
          return c(r("firstx")(e.data), t);
        })
        .catch(function (t) {
          return (e || (e = n("Promise"))).reject(t);
        });
    }
    function c(e, t) {
      var n = {
        pageLimit: e.ad_limit_on_page,
        pageVolume: e.ad_volume_on_page,
        scopeLimit: e.ad_limit_on_scope,
        scopeVolume: e.ad_volume_on_scope,
        pageName: e.page_name,
        level: r("AdLimitsAdLimitStatusEnum").BELOW,
        pageLimitStatus: r("AdLimitsAdLimitStatusEnum").BELOW,
        scopeLimitStatus: r("AdLimitsAdLimitStatusEnum").BELOW,
        isAdmin: e.is_admin,
        pageID: t.pageID,
        showPageLimitRemovedNotice: e.show_page_limit_removed_notice,
      };
      o("AdLimitsStatusUtils").computeAndUpdateLimitStatus(n);
      var a = {
        accountID: t.adAccountID,
        eventName: "data_loaded",
        pageIDs: [t.pageID],
        checkResults: [
          o("AdLimitsSharedLoggingUtils").mapLoggingLimitStatusType(n.level),
        ],
        component: null,
      };
      return (o("AdLimitsAdsManagerLoggingUtils").log(a), n);
    }
    var d = s;
    l.default = d;
  },
  98,
);
