__d(
  "AdsCFDirectDealDataStore",
  [
    "invariant",
    "AdsAudienceDirectConfig",
    "AdsDataAtom",
    "AdsDirectDealsDataManager",
    "AdsDirectDealsDealsByAdAccountLoadedDataActionFlux",
    "FluxLoadObjectStore",
    "adsCreateStoreThunkSelector",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = (function (e) {
        function t() {
          for (var t, n = arguments.length, o = new Array(n), a = 0; a < n; a++)
            o[a] = arguments[a];
          return (
            (t = e.call.apply(e, [this].concat(o)) || this),
            (t.getDealByID = function (e, n) {
              var r = t.get(e);
              if (r.isLoading() || r.isEmpty()) return null;
              var o = r.getValueEnforcing();
              return (
                o.filter(function (e) {
                  return e.id === n;
                })[0] || null
              );
            }),
            (t.getDealByIDSelector = r("adsCreateStoreThunkSelector")(
              babelHelpers.assertThisInitialized(t),
              t.getDealByID.bind(babelHelpers.assertThisInitialized(t)),
            )),
            babelHelpers.assertThisInitialized(t) ||
              babelHelpers.assertThisInitialized(t)
          );
        }
        babelHelpers.inheritsLoose(t, e);
        var n = t.prototype;
        return (
          (n.__load = function (t) {
            r("AdsDirectDealsDataManager").getAvailableDeals(t);
          }),
          (n.getDealByIDEnforcing = function (t, n) {
            var e = this.getDealByID(t, n);
            return (e || s(0, 543), e);
          }),
          (n.reduce = function (t, n) {
            var e = n.action;
            if (!r("AdsAudienceDirectConfig").isDirectDealsUser) return t;
            switch (e.actionType) {
              case o("AdsDirectDealsDealsByAdAccountLoadedDataActionFlux")
                .actionType:
                return this.__handleOne(t, e.adAccountID, e.deals);
              default:
                return t;
            }
          }),
          t
        );
      })(r("FluxLoadObjectStore"));
    u.__moduleID = i.id;
    var c = new u(e || (e = r("AdsDataAtom")));
    t.debug_AdsCFDirectDealDataStore = u;
    var d = c;
    l.default = d;
  },
  98,
);
