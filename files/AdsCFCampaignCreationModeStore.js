__d(
  "AdsCFCampaignCreationModeStore",
  [
    "AdsCFCampaignCreationModeStoreState",
    "AdsDataAtom",
    "FluxReduceStore",
    "adsCFCampaignCreationModeReducer",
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
          (n.getInitialState = function () {
            return r("AdsCFCampaignCreationModeStoreState")();
          }),
          (n.reduce = function (t, n) {
            var e = n.action,
              o = t;
            return (
              (o = o.set("previousCreationMode", o.get("creationMode"))),
              (o = r("adsCFCampaignCreationModeReducer")(o, e)),
              o
            );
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
