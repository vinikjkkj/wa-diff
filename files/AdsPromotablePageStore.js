__d(
  "AdsPromotablePageStore",
  [
    "invariant",
    "AdsBaseConnectionObjectStore",
    "AdsPageStore",
    "AdsWhatsAppConnectAccountDialogVerifyCodeSuccessActionFlux",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = (function (e) {
        function t() {
          for (var t, n = arguments.length, r = new Array(n), o = 0; o < n; o++)
            r[o] = arguments[o];
          return (
            (t = e.call.apply(e, [this].concat(r)) || this),
            (t.__filterConnectionObject = function (e) {
              s(0, 1537, t.constructor.name, "__filterConnectionObject");
            }),
            babelHelpers.assertThisInitialized(t) ||
              babelHelpers.assertThisInitialized(t)
          );
        }
        babelHelpers.inheritsLoose(t, e);
        var n = t.prototype;
        return (
          (n.getAllFor = function (t, n) {
            return r("AdsPageStore").getAllPromotable(n);
          }),
          (n.getAllCachedFor = function (t, n) {
            var e = new Map();
            return (
              n.forEach(function (t) {
                return e.set(t, r("AdsPageStore").getCached(t));
              }),
              e
            );
          }),
          (n.__getActionTypes = function () {
            return [
              o("AdsWhatsAppConnectAccountDialogVerifyCodeSuccessActionFlux")
                .actionType,
            ];
          }),
          (n.__onDispatch = function (t) {
            var e = t.action;
            switch (e.type) {
              case o(
                "AdsWhatsAppConnectAccountDialogVerifyCodeSuccessActionFlux",
              ).actionType:
                this.$AdsPromotablePageStoreClass$p_1(e.pageID);
                break;
            }
          }),
          (n.$AdsPromotablePageStoreClass$p_1 = function (t) {
            r("AdsPageStore").refetchPage([t]);
          }),
          t
        );
      })(r("AdsBaseConnectionObjectStore")),
      u = new e(),
      c = u;
    l.default = c;
  },
  98,
);
