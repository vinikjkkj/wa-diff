__d(
  "AdsPromoAdsStickySettingOnPublishCompletedLoggerPlugin",
  [
    "AdAsyncRequestStatus",
    "AdsPromoAdsStickySettingGKStore",
    "AdsPromoAdsStickySettingPublishStash",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t,
        n =
          (t =
            e == null
              ? void 0
              : e.filter(function (e) {
                  return e.ad_object_type === "ad";
                })) != null
            ? t
            : [],
        o = new Set(
          n
            .filter(function (e) {
              return e.status !== r("AdAsyncRequestStatus").SUCCESS;
            })
            .map(function (e) {
              return e.ad_object_id;
            }),
        );
      return new Set(
        n
          .filter(function (e) {
            return (
              e.status === r("AdAsyncRequestStatus").SUCCESS &&
              !o.has(e.ad_object_id)
            );
          })
          .map(function (e) {
            return e.ad_object_id;
          }),
      );
    }
    var s = {
        log: function (n) {
          try {
            var t,
              a = o(
                "AdsPromoAdsStickySettingPublishStash",
              ).getStashedAlwaysOnEntries();
            if (a.size === 0 || n.isInitialRequestFailure) return;
            var i = e(
              (t = n.response.fragment_statuses) == null ? void 0 : t.data,
            );
            for (var l of a) {
              var s = l[0],
                u = l[1];
              (u.isNewAdgroup || i.has(s)) &&
                r("AdsPromoAdsStickySettingGKStore").updateAlwaysOnFlags(
                  s,
                  u.fields,
                );
            }
          } catch (e) {
          } finally {
            o("AdsPromoAdsStickySettingPublishStash").clearStash();
          }
        },
      },
      u = s;
    l.default = u;
  },
  98,
);
