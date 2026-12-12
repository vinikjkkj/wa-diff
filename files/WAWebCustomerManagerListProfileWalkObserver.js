__d(
  "WAWebCustomerManagerListProfileWalkObserver",
  [
    "WAWebCustomerManagerListLoadJourney",
    "WAWebCustomerManagerProfileApiQplCategory",
    "WAWebCustomerManagerProfilePagesQpl",
  ],
  function (t, n, r, o, a, i, l) {
    var e = function (t) {
      var e = o(
          "WAWebCustomerManagerProfilePagesQpl",
        ).observeCustomerProfileWalk(t),
        n = null,
        r = !1,
        a = {
          pageRequested: function () {
            n == null &&
              (n = o("WAWebCustomerManagerListLoadJourney").beginListLoad(
                t.firstPageNumber,
              ));
            var a = e.pageRequested();
            return function (e) {
              (a(e),
                e.kind === "accepted" &&
                  e.page.isMissingContainer === !0 &&
                  (r = !0));
            };
          },
          walkSettled: function (o, a) {
            (e.walkSettled(o, a), n != null && s(n, o, a, r));
          },
        };
      return a;
    };
    function s(e, t, n, r) {
      n
        ? o("WAWebCustomerManagerListLoadJourney").cancelSupersededListLoad(e)
        : t != null
          ? o("WAWebCustomerManagerListLoadJourney").settleListLoad(
              e,
              o(
                "WAWebCustomerManagerProfileApiQplCategory",
              ).customerProfileReadErrorCategory(t),
            )
          : o("WAWebCustomerManagerListLoadJourney").settleListLoad(
              e,
              r ? "missing_container" : null,
            );
    }
    l.observeListProfileWalk = e;
  },
  98,
);
