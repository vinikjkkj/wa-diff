__d(
  "AdsCFCampaignSelectAppStore",
  ["AdsDataAtom", "FluxReduceStore", "ads-app-platforms"],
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
          (n.getInitialState = function () {
            return {
              selectedAppStore: o("ads-app-platforms").MOBILE_STORE.GOOGLE_PLAY,
            };
          }),
          (n.__getActionTypes = function () {
            return [];
          }),
          (n.reduce = function (t) {
            return t;
          }),
          t
        );
      })(r("FluxReduceStore"));
    s.__moduleID = i.id;
    var u = new s(e || (e = r("AdsDataAtom")));
    l.default = u;
  },
  98,
);
