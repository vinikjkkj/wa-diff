__d(
  "AdsCFActiveCampaignIDStore",
  [
    "AdsCFActiveCampaignIDState",
    "AdsCFCampaignCreationMode",
    "AdsCFCampaignUtils",
    "AdsCFNewCampaignIDGenerator",
    "AdsCreationAddCampaignIDsDataActionFlux",
    "AdsCreationSelectNewCampaignActionFlux",
    "AdsDataAtom",
    "AdsPageTransitionActionFlux",
    "AdsSelectorUtils",
    "FluxReduceStore",
    "adsCFCampaignCreationModeSelector",
    "adsCFCampaignGroupRecordSelector",
    "immutable",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = [
        r("adsCFCampaignCreationModeSelector"),
        r("adsCFCampaignGroupRecordSelector"),
      ],
      c = (function (t) {
        function n() {
          return t.apply(this, arguments) || this;
        }
        babelHelpers.inheritsLoose(n, t);
        var a = n.prototype;
        return (
          (a.getInitialState = function () {
            return new (r("AdsCFActiveCampaignIDState"))();
          }),
          (a.getState = function () {
            return t.prototype.getState.call(this);
          }),
          (a.reduce = function (n, a) {
            (s || (s = r("AdsDataAtom"))).waitFor(
              (e || (e = o("AdsSelectorUtils"))).getStoreDispatchTokens(u),
            );
            var t = d(n, a);
            return m(t);
          }),
          n
        );
      })(r("FluxReduceStore"));
    c.__moduleID = i.id;
    function d(e, t) {
      var n = t.action;
      if (o("AdsCFCampaignUtils").shouldRegenerateCampaign(n.type)) return p();
      if (o("AdsCFCampaignUtils").isChangeCreationModeAction(n.type))
        return _(e, n);
      switch (n.type) {
        case o("AdsCreationAddCampaignIDsDataActionFlux").actionType:
          return g(e, n);
        case o("AdsPageTransitionActionFlux").actionType:
          return f(e);
      }
      return e;
    }
    function m(e) {
      var t = r("adsCFCampaignCreationModeSelector")().creationMode,
        n = y(e, t),
        o = e;
      return (e.ids !== n && (o = e.set("ids", n)), o);
    }
    function p() {
      var e = r("adsCFCampaignCreationModeSelector")().creationMode,
        t = r("AdsCFNewCampaignIDGenerator").getNextNewID(e);
      return h(new (r("AdsCFActiveCampaignIDState"))(), [t], e);
    }
    function _(e, t) {
      var n = r("adsCFCampaignCreationModeSelector")().creationMode,
        a = y(e, n);
      switch (n) {
        case r("AdsCFCampaignCreationMode").IMPORT:
        case r("AdsCFCampaignCreationMode").SINGLE:
          break;
        case r("AdsCFCampaignCreationMode").USING_EXISTING: {
          switch (t.type) {
            case o("AdsCreationSelectNewCampaignActionFlux").actionType:
              a = r("immutable").Set([
                r("AdsCFNewCampaignIDGenerator").getNextNewID(
                  r("AdsCFCampaignCreationMode").USING_EXISTING,
                ),
              ]);
              break;
            default:
              t.campaignID && (a = r("immutable").Set([t.campaignID]));
              break;
          }
          break;
        }
      }
      return (
        a.size === 0 &&
          (a = r("immutable").Set([
            r("AdsCFNewCampaignIDGenerator").getNextNewID(n),
          ])),
        h(e, a, n)
      );
    }
    function f(e) {
      return e.clearIDs();
    }
    function g(e, t) {
      var n = r("adsCFCampaignCreationModeSelector")().creationMode,
        o = y(e, n),
        a = r("immutable").Set(t.campaignIDs);
      return h(e, o.union(a), n);
    }
    function h(e, t, n) {
      var o = t;
      return (
        Array.isArray(o) && (o = r("immutable").Set(o)),
        e.setIn(["idsMap", n], o)
      );
    }
    function y(e, t) {
      return e.getIn(["idsMap", t]);
    }
    var C = new c(s || (s = r("AdsDataAtom")));
    l.default = C;
  },
  98,
);
