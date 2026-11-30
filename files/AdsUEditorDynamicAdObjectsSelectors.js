__d(
  "AdsUEditorDynamicAdObjectsSelectors",
  [
    "AdsLoadObjectUtils",
    "AdsMgmtCampaignDynamicStore",
    "AdsMgmtCampaignGroupDynamicStore",
    "AdsUEditorSelectorUtils",
    "LoadObject",
    "adsCreateSelector",
    "adsMemoizeWithArgs",
    "adsUEditorCampaignGroupPublishStatusSelector",
    "adsUEditorCampaignPublishStatusSelector",
    "adsUEditorSelectedCampaignGroupIDsSelector",
    "adsUEditorSelectedCampaignIDsSelector",
    "immutable",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(e, t, n) {
      var r = typeof e == "function" ? e() : e;
      return r.getSingleField(t, n);
    }
    function u(e, t, n) {
      var r = typeof e == "function" ? e() : e;
      return r.getSingleField(t, n);
    }
    var c = (e = r("adsMemoizeWithArgs"))(
        function (e) {
          return r("adsCreateSelector")(
            [
              o("adsUEditorSelectedCampaignGroupIDsSelector")
                .adsUEditorSelectedCampaignGroupIDsSelector,
              o("adsUEditorCampaignGroupPublishStatusSelector")
                .adsUEditorCampaignGroupPublishStatusSelector,
              r("AdsMgmtCampaignGroupDynamicStore").toFluxSelector(),
            ],
            function (n, a, l) {
              var t = n.map(function (t) {
                var n;
                return [
                  t,
                  ((n = a.get(t)) == null ? void 0 : n.isNew) !== !1
                    ? r("LoadObject").withValue(void 0, {
                        creatorModuleID: i.id,
                      })
                    : s(l, t, e),
                ];
              });
              return o("AdsLoadObjectUtils").allByKey(r("immutable").Map(t));
            },
            { name: i.id },
          );
        },
        function (e) {
          return e;
        },
        i.id + ".campaignGroupFieldMap",
      ),
      d = e(
        function (e) {
          return r("adsCreateSelector")(
            [
              o("adsUEditorSelectedCampaignGroupIDsSelector")
                .adsUEditorSelectedCampaignGroupIDsSelector,
              o("adsUEditorCampaignGroupPublishStatusSelector")
                .adsUEditorCampaignGroupPublishStatusSelector,
              r("AdsMgmtCampaignGroupDynamicStore").toFluxSelector(),
            ],
            function (n, a, l) {
              var t = n.map(function (t) {
                  var n;
                  return ((n = a.get(t)) == null ? void 0 : n.isNew) !== !1
                    ? r("LoadObject").withValue(void 0, {
                        creatorModuleID: i.id,
                      })
                    : s(l, t, e);
                }),
                u = o("AdsLoadObjectUtils").all(t);
              return u.mapValue(
                o("AdsUEditorSelectorUtils").memoizeBulkAggregation(
                  function (e) {
                    return e;
                  },
                ),
              );
            },
            { name: i.id },
          );
        },
        function (e) {
          return e;
        },
        i.id + ".campaignGroupBulkField",
      ),
      m = e(
        function (e) {
          return r("adsCreateSelector")(
            [
              r("adsUEditorSelectedCampaignIDsSelector"),
              r("adsUEditorCampaignPublishStatusSelector"),
              r("AdsMgmtCampaignDynamicStore").toFluxSelector(),
            ],
            function (n, a, l) {
              var t = n.map(function (t) {
                var n;
                return [
                  t,
                  ((n = a.get(t)) == null ? void 0 : n.isNew) !== !1
                    ? r("LoadObject").withValue(void 0, {
                        creatorModuleID: i.id,
                      })
                    : u(l, t, e),
                ];
              });
              return o("AdsLoadObjectUtils").allByKey(r("immutable").Map(t));
            },
            { name: i.id },
          );
        },
        function (e) {
          return e;
        },
        i.id + ".campaignFieldMap",
      ),
      p = e(
        function (e) {
          return r("adsCreateSelector")(
            [
              r("adsUEditorSelectedCampaignIDsSelector"),
              r("adsUEditorCampaignPublishStatusSelector"),
              r("AdsMgmtCampaignDynamicStore").toFluxSelector(),
            ],
            function (n, a, l) {
              var t = n.map(function (t) {
                  var n;
                  return ((n = a.get(t)) == null ? void 0 : n.isNew) !== !1
                    ? r("LoadObject").withValue(void 0, {
                        creatorModuleID: i.id,
                      })
                    : u(l, t, e);
                }),
                s = o("AdsLoadObjectUtils").all(t);
              return s.mapValue(
                o("AdsUEditorSelectorUtils").memoizeBulkAggregation(
                  function (e) {
                    return e;
                  },
                ),
              );
            },
            { name: i.id },
          );
        },
        function (e) {
          return e;
        },
        i.id + ".campaignBulkField",
      ),
      _ = { fieldMap: c, bulkField: d },
      f = { fieldMap: m, bulkField: p };
    ((l.campaignGroup = _), (l.campaign = f));
  },
  98,
);
