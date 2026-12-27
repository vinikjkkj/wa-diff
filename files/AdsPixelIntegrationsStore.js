__d(
  "AdsPixelIntegrationsStore",
  [
    "invariant",
    "AdsAdsPixelCmsLoadErrorDataActionFlux",
    "AdsAdsPixelCmsLoadSuccessDataActionFlux",
    "AdsDataAtom",
    "AdsPixelIntegrationDataManager",
    "FluxLoadObjectStore",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = (function (e) {
        function t() {
          return e.apply(this, arguments) || this;
        }
        babelHelpers.inheritsLoose(t, e);
        var n = t.prototype;
        return (
          (n.getContent = function (t, n, r) {
            return this.get(this.$AdsPixelIntegrationsStoreClass$p_1(t, n, r));
          }),
          (n.__getActionTypes = function () {
            return [
              this.getActionTypeStartLoad(),
              o("AdsAdsPixelCmsLoadErrorDataActionFlux").actionType,
              o("AdsAdsPixelCmsLoadSuccessDataActionFlux").actionType,
            ];
          }),
          (n.reduce = function (t, n) {
            var e = n.action,
              r;
            switch (e.type) {
              case o("AdsAdsPixelCmsLoadSuccessDataActionFlux").actionType:
                return (
                  (r = this.$AdsPixelIntegrationsStoreClass$p_1(
                    e.pixelID,
                    e.name,
                    e.additionalParams,
                  )),
                  this.__handleOne(t, r, e.content)
                );
              case o("AdsAdsPixelCmsLoadErrorDataActionFlux").actionType:
                return (
                  (r = this.$AdsPixelIntegrationsStoreClass$p_1(
                    e.pixelID,
                    e.name,
                    e.additionalParams,
                  )),
                  this.__handleOne(t, r, e.error)
                );
              default:
                return t;
            }
          }),
          (n.__load = function (t) {
            var e = this.$AdsPixelIntegrationsStoreClass$p_2(t),
              n = e.additionalParams,
              r = e.name,
              a = e.pixelID;
            o("AdsPixelIntegrationDataManager").setIntegration(a, r, n);
          }),
          (n.$AdsPixelIntegrationsStoreClass$p_1 = function (t, n, r) {
            return r == null
              ? t + "~" + n
              : t + "~" + n + "~" + JSON.stringify(r);
          }),
          (n.$AdsPixelIntegrationsStoreClass$p_2 = function (t) {
            var e = t.split("~"),
              n = e[0],
              o = e[1],
              a = e[2];
            return (
              n || s(0, 18100, n, t),
              r("nullthrows")(o, "Unexpected null: CMSName"),
              a == null
                ? { name: o, pixelID: n }
                : { additionalParams: JSON.parse(a), name: o, pixelID: n }
            );
          }),
          t
        );
      })(r("FluxLoadObjectStore"));
    u.__moduleID = i.id;
    var c = new u(e || (e = r("AdsDataAtom")));
    l.default = c;
  },
  98,
);
