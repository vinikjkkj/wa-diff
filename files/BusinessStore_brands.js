__d(
  "BusinessStore.brands",
  [
    "AdsDataAtom",
    "AppConstants.brands",
    "BrandDataLoader.brands",
    "FluxLoadObjectStore",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = (function (e) {
        function t() {
          return e.apply(this, arguments) || this;
        }
        babelHelpers.inheritsLoose(t, e);
        var n = t.prototype;
        return (
          (n.__getActionTypes = function () {
            var e;
            return [
              this.getActionTypeStartLoad(),
              (e = r("AppConstants.brands")).BRAND_ACTION.FETCH_ERROR,
              e.BRAND_ACTION.FETCH_START,
              e.BRAND_ACTION.FETCH_SUCCESS,
              e.BRAND_ACTION.VALIDATE_SUCCESS,
            ];
          }),
          (n.reduce = function (t, n) {
            var e = n.action;
            switch (e.type) {
              case r("AppConstants.brands").BRAND_ACTION.FETCH_START:
                return this.__setLoading(t, [e.businessID]);
              case r("AppConstants.brands").BRAND_ACTION.FETCH_SUCCESS:
                return this.__handleOne(t, e.businessID, e.data);
              case r("AppConstants.brands").BRAND_ACTION.FETCH_ERROR:
                return this.__handleOne(t, e.businessID, e.error);
              case r("AppConstants.brands").BRAND_ACTION.VALIDATE_SUCCESS:
                return this.__handleOne(t, e.businessID, e.data);
              default:
                return t;
            }
          }),
          (n.__load = function (t) {
            o("BrandDataLoader.brands").getBrandDetails(t);
          }),
          t
        );
      })(r("FluxLoadObjectStore"));
    s.__moduleID = i.id;
    var u = new s(e || (e = r("AdsDataAtom")));
    l.default = u;
  },
  98,
);
