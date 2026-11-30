__d(
  "AdsCFCampaignStateUtils",
  [
    "invariant",
    "AdsAPICampaignRecord",
    "AdsCampaignRecordAccessors",
    "AdsPlacementAPISpecWriterUtils",
    "FBLogger",
    "LoadObject",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = new (r("AdsAPICampaignRecord"))(),
      u = r("LoadObject").withValue(e, { creatorModuleID: i.id }),
      c = (function () {
        function e() {}
        var t = e.prototype;
        return (
          (t.getLoadObjectCampaignWithAggregatedVariables = function (t, n, a) {
            if (!this.$1 || !this.$2 || !this.$3 || this.$4(t, n)) {
              var e = h(n),
                i = _(t, n),
                l = o(
                  "AdsPlacementAPISpecWriterUtils",
                ).aggregateCampaignPlacementSpecs(i, a.getValueEnforcing());
              ((l = r("AdsCampaignRecordAccessors").id.set(e, l)),
                (this.$3 = a.setValue(l)),
                (this.$2 = t),
                (this.$1 = n));
            }
            return this.$3;
          }),
          (t.$4 = function (t, n) {
            var e = this;
            return (
              n !== this.$1 ||
              n.ids.some(function (n) {
                return (e.$2 || s(0, 5233), e.$2.get(n) !== t.get(n));
              })
            );
          }),
          e
        );
      })(),
      d = new c();
    function m(e, t, n) {
      n === void 0 && (n = !0);
      var o = t.ids;
      if (o.size === 0)
        return (
          r("FBLogger")("ads").warn(
            "Attemping to access campaign when none exists yet. Using empty campaign",
          ),
          u
        );
      o.size >= 1 || s(0, 5234);
      var a = e.get(o.first());
      return a == null || !a.hasValue()
        ? (r("FBLogger")("ads").info(
            "campaign store returns an empty campaign with selectedID %s ",
            o.first(),
          ),
          u)
        : (o.size > 1 &&
            n === !0 &&
            (a = d.getLoadObjectCampaignWithAggregatedVariables(e, t, a)),
          a);
    }
    function p(e, t) {
      return m(e, t).getValueEnforcing();
    }
    function _(t, n) {
      var r = g(n);
      return r.map(function (n) {
        var r = t.get(n);
        return r == null || !r.hasValue() ? e : r.getValueEnforcing();
      });
    }
    function f(e, t) {
      var n = t.ids;
      return n.size === 0 ? null : p(e, t);
    }
    function g(e) {
      return e.ids.toArray();
    }
    function h(e) {
      return e.ids.toArray().join(",");
    }
    function y(e) {
      return e.split(",");
    }
    ((l.getFirstSelectedLoadObject = m),
      (l.getFirstSelectedRecord = p),
      (l.getAllActiveRecords = _),
      (l.getFirstSelectedRecordNullable = f),
      (l.getActiveCampaignIDs = g),
      (l.getActiveAggregateCampaignID = h),
      (l.unpackAggregateCampaignID = y));
  },
  98,
);
