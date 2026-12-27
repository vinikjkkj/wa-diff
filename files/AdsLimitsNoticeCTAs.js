__d(
  "AdsLimitsNoticeCTAs",
  [
    "fbt",
    "AdLimitsStatusUtils",
    "AdLimitsUnitConstants",
    "AdsAdLimitsRedirectionUtils",
    "AdsHelpTrayUIActions",
    "AdsPermissionNotificationNotificationRequestAction",
    "AsyncRequest",
    "GeoPopoverLearnMoreButton.react",
    "XAdPermissionNotificationControllerRouteBuilder",
    "promiseDone",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react")),
      c = {
        getIsVisible: function () {
          return !0;
        },
        label: s._(/*BTDS*/ ""),
        onClick: o("AdsAdLimitsRedirectionUtils")
          .openAllocationToolForPageAndAccount,
      },
      d = {
        getIsVisible: function () {
          return !0;
        },
        label: s._(/*BTDS*/ ""),
        onClick: o("AdsAdLimitsRedirectionUtils").openAdsManagerTable,
      };
    function m() {
      o("AdsHelpTrayUIActions").pushCMSIDToHistory(
        o("AdLimitsUnitConstants").AD_LIMIT_LEGEND_LEARN_MORE_ID,
      );
    }
    function p() {
      return u.jsx(r("GeoPopoverLearnMoreButton.react"), { onClick: m });
    }
    p.displayName = p.name + " [from " + i.id + "]";
    var _ = p,
      f = {
        getIsVisible: function (t) {
          return t == null;
        },
        label: s._(/*BTDS*/ ""),
        onClick: function (t, n, a, l, s, u) {
          var e = o("AdLimitsStatusUtils").getErrorCodeFromPermissionStatus(
              u.level,
            ),
            c = {
              error_code: Number(e),
              page_id: t,
              notification_substate: u.level,
              ad_account_id: n,
            },
            d = r("XAdPermissionNotificationControllerRouteBuilder")
              .buildUri(c)
              .toString();
          r("promiseDone")(
            new (r("AsyncRequest"))()
              .setURI(d)
              .exec()
              .then(
                function (e) {
                  (l(),
                    r(
                      "AdsPermissionNotificationNotificationRequestAction",
                    ).dispatch(c, {
                      line: "88",
                      module: "AdsLimitsNoticeCTAs.js",
                      moduleID: i.id,
                    }));
                },
                function (e) {
                  s();
                },
              ),
          );
        },
      };
    ((l.manageAdLimitsCTA = c),
      (l.viewAdsForPageCTA = d),
      (l.learnMoreComponent = _),
      (l.notifyAdminCTA = f));
  },
  226,
);
