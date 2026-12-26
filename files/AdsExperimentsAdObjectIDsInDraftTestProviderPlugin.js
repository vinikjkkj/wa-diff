__d(
  "AdsExperimentsAdObjectIDsInDraftTestProviderPlugin",
  [
    "AdsAdgroupDraftFragmentStore",
    "AdsCampaignDraftFragmentStore",
    "AdsCampaignGroupDraftFragmentStore",
    "AdsLoadObjectUtils",
    "AdsPEAdgroupSelectors",
    "AdsPECampaignGroupSelectors",
    "AdsPECampaignSelectors",
    "DuplicationUpgradeAbTestingExperimentUtils",
    "adsUEditorAccountIDSelector",
    "immutable",
    "nullthrows",
    "qex",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      return r("qex")._("5415") === !0;
    }
    function s(t, n) {
      return e()
        ? n.filter(function (e) {
            var n,
              r,
              o = t.getRaw(e).values;
            return (
              ((n = o.get("include_in_ad_study_id")) == null
                ? void 0
                : n.newValue) != null ||
              ((r = o.get("include_in_ad_study_cell_id")) == null
                ? void 0
                : r.newValue) != null
            );
          })
        : n;
    }
    function u() {
      var e,
        t = [],
        n = [],
        a = (e = r("immutable")).Map(),
        i = e.Map(),
        l = e.Map(),
        u = e.Map(),
        d = e.Map(),
        m = r("AdsCampaignGroupDraftFragmentStore").getNewIDsFor(
          r("adsUEditorAccountIDSelector")(),
        );
      if (((m = s(r("AdsCampaignGroupDraftFragmentStore"), m)), m.size > 0)) {
        var p = o("AdsLoadObjectUtils").getLoadedValuesFromMap(
          o("AdsPECampaignGroupSelectors").getAllSelector()(m),
        );
        p.forEach(function (e) {
          var r = o(
            "DuplicationUpgradeAbTestingExperimentUtils",
          ).isDuplicationUpgradeLightweightABTest(e.lightweight_split_test);
          e.include_in_ad_study_cell_id != null &&
            (n.push(e.id),
            e.source_campaign_id != null && !r && t.push(e.source_campaign_id));
          var s = e.include_in_ad_study_id;
          if (s != null) {
            var u = r ? null : e.source_campaign_id,
              d = c({
                adObjectIDToStudyID: l,
                studyIDToAdObjectIDs: a,
                studyID: s,
                adObjectID: e.id,
                adObjectSourceID: u,
              }),
              m = d.updatedAdObjectIDToStudyID,
              p = d.updatedStudyIDToAdObjectIDs;
            ((l = m), (a = p), (i = i.set(s, "campaign")));
          }
        });
      }
      var _ = [],
        f = [],
        g = r("AdsCampaignDraftFragmentStore").getNewIDsFor(
          r("adsUEditorAccountIDSelector")(),
        );
      if (((g = s(r("AdsCampaignDraftFragmentStore"), g)), g.size > 0)) {
        var h = o("AdsLoadObjectUtils").getLoadedValuesFromMap(
          o("AdsPECampaignSelectors").getAllSelector()(g),
        );
        h.forEach(function (e) {
          var t = o(
            "DuplicationUpgradeAbTestingExperimentUtils",
          ).isDuplicationUpgradeLightweightABTest(e.lightweight_split_test);
          e.include_in_ad_study_cell_id != null &&
            (f.push(e.id),
            e.source_adset_id != null && !t && _.push(e.source_adset_id));
          var n = e.include_in_ad_study_id;
          if (n != null) {
            var r = t ? null : e.source_adset_id,
              s = c({
                adObjectIDToStudyID: l,
                studyIDToAdObjectIDs: a,
                studyID: n,
                adObjectID: e.id,
                adObjectSourceID: r,
              }),
              u = s.updatedAdObjectIDToStudyID,
              d = s.updatedStudyIDToAdObjectIDs;
            ((l = u), (a = d), (i = i.set(n, "ad_set")));
          }
        });
      }
      var y = [],
        C = [],
        b = r("immutable").Map(),
        v = r("immutable").Map(),
        S = r("AdsAdgroupDraftFragmentStore").getNewIDsFor(
          r("adsUEditorAccountIDSelector")(),
        );
      if (((S = s(r("AdsAdgroupDraftFragmentStore"), S)), S.size > 0)) {
        var R = o("AdsLoadObjectUtils").getLoadedValuesFromMap(
          o("AdsPEAdgroupSelectors").getAllSelector_LEGACY()(S),
        );
        R.forEach(function (e) {
          var t = e.include_in_ad_study_id;
          if (
            (e.include_in_ad_study_cell_id != null &&
              (C.push(e.id),
              e.source_ad_id != null && y.push(e.source_ad_id),
              (b = b.set(e.campaign_id, r("nullthrows")(t))),
              (v = v.set(e.adset_id, r("nullthrows")(t)))),
            t != null)
          ) {
            var n = c({
                adObjectIDToStudyID: l,
                studyIDToAdObjectIDs: a,
                studyID: t,
                adObjectID: e.id,
                adObjectSourceID: e.source_ad_id,
              }),
              o = n.updatedAdObjectIDToStudyID,
              s = n.updatedStudyIDToAdObjectIDs;
            ((l = o), (a = s), (i = i.set(t, "ad")));
          }
        });
      }
      return {
        originalAdgroupIDs: r("immutable").Set(y),
        variantAdgroupIDs: r("immutable").Set(C),
        originalCampaignGroupIDs: r("immutable").Set(t),
        variantCampaignGroupIDs: r("immutable").Set(n),
        originalCampaignIDs: r("immutable").Set(_),
        variantCampaignIDs: r("immutable").Set(f),
        adObjectIDToStudyID: l,
        studyIDToAdObjectIDs: a,
        studyIDToStudyLevel: i,
        studyIDToStudyType: r("immutable").Map(),
        parentCampaignGroupIDToMCTID: b,
        parentCampaignGroupIDToPublishedMCTID: u,
        parentCampaignIDToMCTID: v,
        publishedAdgroupIDToCreativeMulticellTestStudyID: d,
        creativeMulticellstudyIDToBudget: new Map(),
      };
    }
    function c(e) {
      var t = e.adObjectID,
        n = e.adObjectIDToStudyID,
        o = e.adObjectSourceID,
        a = e.studyID,
        i = e.studyIDToAdObjectIDs,
        l = n,
        s = i,
        u = r("immutable").Set([t]);
      (o != null && (u = u.add(o)),
        u.toArray().forEach(function (e) {
          l = l.set(e, a);
        }));
      var c = i.get(a);
      return (
        c == null ||
          (u = r("immutable").Set([].concat(u.toArray(), c.toArray()))),
        (s = s.set(a, u)),
        { updatedAdObjectIDToStudyID: l, updatedStudyIDToAdObjectIDs: s }
      );
    }
    var d = { initialState: u() },
      m = d;
    l.default = m;
  },
  98,
);
