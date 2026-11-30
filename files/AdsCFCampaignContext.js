__d(
  "AdsCFCampaignContext",
  [
    "AdsAdObjectRelayIDUtils",
    "AdsCFActiveCampaignGroupIDProvider",
    "AdsCFCampaignGroupContext",
    "AdsCFCampaignUtils",
    "LoadObject",
    "VultureJSDeadSelector",
    "adsCFAdgroupIDsSelector",
    "adsCFAdgroupsSelector",
    "adsCFCampaignStateSelector",
    "adsConvertAdObjectRecordToPlainJS",
    "adsCreateSelector",
    "adsCreateStoreSelector",
    "adsEnforcePureGetStores",
    "adsStoreToSelector",
    "immutable",
    "vulture",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("AdsCFActiveCampaignGroupIDProvider").toFluxStore(),
      s = (function (t) {
        function n(a) {
          var l, s, u;
          r("adsEnforcePureGetStores")(a);
          var c = (s = r("adsCreateSelector"))(
              [a, (u = r("adsCFCampaignStateSelector"))],
              function (t, n) {
                return t
                  .map(function (e) {
                    var t = n.get(e);
                    return t && t.getValue();
                  })
                  .filter(Boolean);
              },
              { name: i.id + ".selectedCampaignsSelector" },
            ),
            d = s(
              [a, u],
              function (t, n) {
                return t
                  .map(function (e) {
                    var t = n.get(e);
                    return (
                      t && r("adsConvertAdObjectRecordToPlainJS")(t.getValue())
                    );
                  })
                  .filter(Boolean);
              },
              { name: i.id + ".selectedCampaignPlainObjectsSelector" },
            ),
            m = r("VultureJSDeadSelector")(
              i.id,
              "selectedRawCampaignsSelector",
            ),
            p = s(
              [r("adsStoreToSelector")(e)],
              function (t) {
                return t.toArray();
              },
              { name: i.id + ".selectedCampaignGroupIDsSelector" },
            ),
            _ = s(
              [
                r("adsCreateStoreSelector")(
                  [],
                  function (t) {
                    return t;
                  },
                  { name: i.id },
                ),
                u,
                a,
              ],
              function (t, n, r) {
                var e = t != null ? t : r[0],
                  o = n.get(e);
                return o != null ? o.getValue() : o;
              },
              { name: i.id + ".campaignSelector" },
            ),
            f = s(
              [
                r("adsCreateStoreSelector")(
                  [],
                  function (t) {
                    return t;
                  },
                  { name: i.id },
                ),
                u,
                a,
              ],
              function (t, n, o) {
                var e = t != null ? t : o[0],
                  a = n.get(e);
                return a != null
                  ? r("adsConvertAdObjectRecordToPlainJS")(a.getValue())
                  : a;
              },
              { name: i.id + ".campaignPlainObjectSelector" },
            );
          return (
            (l = t.call(this, p) || this),
            (l.campaignCombinedErrorsSelector = r("VultureJSDeadSelector")(
              i.id,
              "campaignCombinedErrorsSelector",
            )),
            (l.adObjectLevel = o(
              "AdsAdObjectRelayIDUtils",
            ).AdsUEditorAdObjectLevels.CAMPAIGN),
            l instanceof n && (l.contextID = i.id),
            (l.campaignSelector = _),
            (l.campaignPlainObjectSelector = f),
            (l.campaignErrorsSelector = r("adsCreateSelector")(
              [],
              function () {
                return (r("vulture")("cNPgBuehwKBTClRdao9lTd9VwrQ="), []);
              },
              { name: i.id + ".campaignErrorsSelector" },
            )),
            (l.selectedCampaignIDsSelector = a),
            (l.selectedCampaignsSelector = c),
            (l.selectedCampaignPlainObjectsSelector = d),
            (l.selectedRawCampaignsSelector = m),
            (l.campaignPublishStatusSelector = r("adsEnforcePureGetStores")(
              r("adsCreateSelector")(
                [a],
                function (t) {
                  return r("immutable").Map(
                    t.map(function (e) {
                      return [
                        e,
                        {
                          isNew: o("AdsCFCampaignUtils").isNewID(e),
                          isNewDraftFragmentWithoutPublishAttempt:
                            o("AdsCFCampaignUtils").isNewID(e),
                          hasDraft: o("AdsCFCampaignUtils").isNewID(e),
                          isDirty: !1,
                          isDeleted: !1,
                          changedFields: r("immutable").Set(),
                        },
                      ];
                    }),
                  );
                },
                i.id + ".campaignPublishStatusSelector",
              ),
            )),
            (l.adgroupIDsForSelectedCampaignsSelector = r(
              "adsEnforcePureGetStores",
            )(
              r("adsCreateSelector")(
                [r("adsCFAdgroupIDsSelector")],
                function (t) {
                  return r("LoadObject").withValue(t, {
                    creatorModuleID: i.id,
                  });
                },
                i.id + ".adgroupIDsForSelectedCampaignsSelector",
              ),
            )),
            (l.adgroupsForSelectedCampaignsSelector = r("adsCreateSelector")(
              [r("adsCFAdgroupsSelector")],
              function (t) {
                return r("LoadObject").withValue([].concat(t), {
                  creatorModuleID: i.id,
                });
              },
              { name: i.id + ".adgroupsForSelectedCampaignsSelector" },
            )),
            l
          );
        }
        return (babelHelpers.inheritsLoose(n, t), n);
      })(r("AdsCFCampaignGroupContext"));
    l.default = s;
  },
  98,
);
