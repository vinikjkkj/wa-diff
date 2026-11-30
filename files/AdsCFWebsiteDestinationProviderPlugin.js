__d(
  "AdsCFWebsiteDestinationProviderPlugin",
  [
    "AdsAccountStore",
    "AdsCFDestinationDataDispatcher",
    "AdsDataAtom",
    "LoadObjectMap",
    "expectationViolation",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = {
        initialState: function (n) {
          return r("LoadObjectMap").create(function (t) {
            (n(function (e) {
              return e.setLoading(t);
            }),
              (e || (e = r("AdsDataAtom"))).isDispatching() &&
                (e || (e = r("AdsDataAtom"))).waitFor([
                  r("AdsAccountStore").getDispatchToken(),
                ]));
            var a = r("AdsAccountStore").getSelectedAccountID();
            if (a == null)
              return r("expectationViolation")(
                "accountID should be set at this point",
              );
            t.forEach(function (e) {
              return o("AdsCFDestinationDataDispatcher").loadWebsite(e, a);
            });
          });
        },
      },
      u = s;
    l.default = u;
  },
  98,
);
