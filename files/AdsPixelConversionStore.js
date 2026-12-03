__d(
  "AdsPixelConversionStore",
  [
    "AdsAccountSelectDataActionFlux",
    "AdsDataAtom",
    "AdsPixelDataManager",
    "AdsPixelServerReceiveDefaultPromotedObjectDataActionFlux",
    "AdsPixelServerReceivePixelStatsDataActionFlux",
    "AdsPixelViewUpdateConversionChoiceActionFlux",
    "FluxStore",
    "ImmutableObject",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = (function (t) {
        function n() {
          return t.call(this, e || (e = r("AdsDataAtom"))) || this;
        }
        babelHelpers.inheritsLoose(n, t);
        var a = n.prototype;
        return (
          (a.__getActionTypes = function () {
            return [
              o("AdsAccountSelectDataActionFlux").actionType,
              o("AdsPixelServerReceiveDefaultPromotedObjectDataActionFlux")
                .actionType,
              o("AdsPixelServerReceivePixelStatsDataActionFlux").actionType,
              o("AdsPixelViewUpdateConversionChoiceActionFlux").actionType,
            ];
          }),
          (a.__onDispatch = function (t) {
            var e = t.action;
            switch (e.actionType) {
              case o("AdsPixelViewUpdateConversionChoiceActionFlux")
                .actionType: {
                ((this.$AdsPixelConversionStoreClass$p_1 = new (r(
                  "ImmutableObject",
                ))(e.data.conversion && e.data.conversion.getAuxiliaryData())),
                  this.__emitChange());
                break;
              }
              case o("AdsAccountSelectDataActionFlux").actionType: {
                this.__emitChange();
                break;
              }
              case o("AdsPixelServerReceiveDefaultPromotedObjectDataActionFlux")
                .actionType: {
                var n = e.data;
                if (n == null) break;
                var a = n.customConversionID,
                  i = n.customEventType,
                  l = n.pixelID,
                  s = n.pixelRule;
                (a != null
                  ? (this.$AdsPixelConversionStoreClass$p_2 = {
                      customConversionID: a,
                    })
                  : s != null
                    ? (this.$AdsPixelConversionStoreClass$p_2 = {
                        customEventType: i,
                        pixelID: l,
                        pixelRule: s,
                      })
                    : (this.$AdsPixelConversionStoreClass$p_2 = {
                        customEventType: i,
                        pixelID: l,
                      }),
                  this.__emitChange());
                break;
              }
            }
          }),
          (a.getConversionChoice = function () {
            return this.$AdsPixelConversionStoreClass$p_1;
          }),
          (a.getDefaultPromotedObject = function () {
            return (
              this.$AdsPixelConversionStoreClass$p_2 ||
                o("AdsPixelDataManager").loadDefaultPromotedObject(),
              this.$AdsPixelConversionStoreClass$p_2
            );
          }),
          n
        );
      })(r("FluxStore"));
    s.__moduleID = i.id;
    var u = new s(),
      c = u;
    l.default = c;
  },
  98,
);
