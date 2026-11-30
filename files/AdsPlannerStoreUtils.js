__d(
  "AdsPlannerStoreUtils",
  [
    "errorCode",
    "AdsReachFrequencyConstants",
    "AdsReachFrequencyIMSOrderStatus",
    "DateTime",
    "getByPath",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    function e(e) {
      return e === "LOW_REACH" || e === "ONE_DAY";
    }
    function u(e) {
      return e.errors
        ? e.errors.filter(function (e) {
            return e.active;
          })
        : [];
    }
    function c(e) {
      return (
        e.errors != null &&
        e.errors.filter(function (e) {
          return e.active;
        }).length > 0
      );
    }
    function d(e, t) {
      var n = !1,
        r = !e.previous_prediction,
        a = u(e);
      if (a.length) {
        if (
          a.find(function (e) {
            return e.code === 1885209;
          })
        )
          return {
            isNewVersion: r,
            isPredictionChanged: n,
            message: null,
            status: "AUDIENCE_TOO_SMALL",
          };
        var i = a.find(function (e) {
          return (
            e.id ===
            o("AdsReachFrequencyConstants").ReachFrequencyErrorCodes
              .PREDICTION_BACKEND_FAILED
          );
        });
        return i && i.code !== 2446357
          ? {
              isNewVersion: r,
              isPredictionChanged: n,
              message: i.message,
              status: "ERROR_RETRY",
            }
          : {
              isNewVersion: r,
              isPredictionChanged: n,
              message: a[0].message,
              status: "ERROR_CANT_RETRY",
            };
      }
      return m(e)
        ? {
            isNewVersion: r,
            isPredictionChanged: n,
            message: null,
            status: "UPDATING",
          }
        : _(e)
          ? {
              isNewVersion: r,
              isPredictionChanged: n,
              message: null,
              status: "PURCHASED",
            }
          : y(e)
            ? {
                isNewVersion: r,
                isPredictionChanged: n,
                message: null,
                status: "DATE_IN_PAST",
              }
            : p(e)
              ? g(e) || h(e)
                ? {
                    isNewVersion: r,
                    isPredictionChanged: !1,
                    message: null,
                    status: "RESERVED",
                  }
                : {
                    isNewVersion: r,
                    isPredictionChanged: n,
                    message: null,
                    status: "PURCHASED",
                  }
              : (t && t.isPredictionChanged && (n = !0),
                n
                  ? {
                      isNewVersion: r,
                      isPredictionChanged: n,
                      message: null,
                      status: "PREDICTION_STALE",
                    }
                  : {
                      isNewVersion: r,
                      isPredictionChanged: n,
                      message: null,
                      status: "AVAILABLE",
                    });
    }
    function m(e) {
      var t = c(e);
      return (
        !t &&
        (e.isPredictionPending ||
          !e.previous_prediction ||
          !!e.isReservationPending)
      );
    }
    function p(e) {
      return (
        !!e.reservationStatus &&
        e.reservationStatus ===
          r("AdsReachFrequencyIMSOrderStatus").IMS_STATUS_RESERVED
      );
    }
    function _(e) {
      return (
        !!e.reservationStatus &&
        e.reservationStatus ===
          r("AdsReachFrequencyIMSOrderStatus").IMS_STATUS_FINALIZED
      );
    }
    function f(e) {
      return p(e) || _(e);
    }
    function g(e) {
      return r("getByPath")(e, ["previous_prediction", "is_io"], !1);
    }
    function h(e) {
      return r("getByPath")(e, ["previous_prediction", "is_trp"], !1);
    }
    function y(e) {
      var t = e.startDate || r("DateTime").localNow(),
        n = r("DateTime").now(t.timezoneID);
      return t.getUnixTimestamp() < n.getUnixTimestamp();
    }
    ((l.isSpendCurveHiddenForTooltipType = e),
      (l.getActiveErrors = u),
      (l.hasActiveErrors = c),
      (l.getStatusForTableRow = d),
      (l.shouldShowSpinnerForTableRow = m),
      (l.isCampaignReserved = p),
      (l.isCampaignPurchased = _),
      (l.isCampaignReservedOrPurchased = f),
      (l.isIOPrediction = g),
      (l.isTRPPrediction = h),
      (l.isVersionInPast = y));
  },
  98,
);
