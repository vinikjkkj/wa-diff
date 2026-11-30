__d(
  "adsPlannerLoadDefaultDestinationID",
  [
    "AdsAccountUtils",
    "Promise",
    "adsDestinationSearchSourceFetchAACPromotableObjects",
    "adsPlannerLoadAccountDefaultPageID",
    "adsPlannerLoadPromotablePages",
    "adsPlannerResolveFirstPageID",
    "promiseDone",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(t) {
      var o = t.account_id,
        a = r("AdsAccountUtils").hasCapability(
          t,
          "CAN_USE_AAC_ENFORCE_PO_SELECTOR",
        ),
        i = r("adsPlannerLoadAccountDefaultPageID")(o);
      return new (e || (e = n("Promise")))(function (e, t) {
        r("adsPlannerLoadPromotablePages")(function (t) {
          var n = function (n) {
            r("promiseDone")(i, function (t) {
              r("adsPlannerResolveFirstPageID")(n, e, t);
            });
          };
          a
            ? r("promiseDone")(
                r("adsDestinationSearchSourceFetchAACPromotableObjects")(o),
                function (e) {
                  var r = e.promotable_page_ids.filter(function (e) {
                    return t.includes(e);
                  });
                  n(r);
                },
              )
            : n(t);
        });
      });
    }
    l.default = s;
  },
  98,
);
