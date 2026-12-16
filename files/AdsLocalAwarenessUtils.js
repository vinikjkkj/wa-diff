__d(
  "AdsLocalAwarenessUtils",
  [
    "AdsAPIObjectives",
    "AdsAdgroupSpecUtils",
    "AdsBulkValueUtils",
    "AdsLocalUtils",
    "AdsODAXUtils",
    "AdsPromotedObjectTypes",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      return o("AdsLocalUtils").isLocalObjective(e) && !!t;
    }
    function s(e, t, n) {
      return (
        e != null &&
        n != null &&
        o("AdsODAXUtils").maybeTranslateObjective(
          e,
          r("AdsPromotedObjectTypes").PLACE_PAGE_SET_ID,
          t,
        ) === r("AdsAPIObjectives").STORE_VISITS
      );
    }
    function u(e, t) {
      return o("AdsLocalUtils").isLocalObjective(e) && !!t;
    }
    function c(e) {
      var t = o("AdsBulkValueUtils").getUniformValue(e, null);
      return o("AdsLocalUtils").isLocalObjective(t);
    }
    function d(e, t) {
      if (!o("AdsLocalUtils").isLocalObjective(t)) return !1;
      var r = n("AdsAdgroupSpecUtils"),
        a = r.getCallToActionType(e);
      return a === "CALL_NOW";
    }
    ((l.isADLACampaign = e),
      (l.isStoreTrafficCampaign = s),
      (l.isDynamicLocalAwareness = u),
      (l.isLocalAwarenessUniformObjective = c),
      (l.isLocalAwarenessAndHasCallNowCallToAction = d));
  },
  98,
);
