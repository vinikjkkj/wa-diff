__d(
  "AdsPEDerivedSelectionStore",
  [
    "invariant",
    "AdsAccountStore",
    "AdsAdObjectIDUtils",
    "AdsBaseDerivedSelectionStore",
    "AdsDataAtom",
    "AdsObjectTypeUtils",
    "AdsPEAdgroupSelectors",
    "AdsPECampaignGroupSelectors",
    "AdsPECampaignSelectors",
    "AdsPENavSectionToSelectionSelectorMap",
    "AdsSelectionLevelSelectors",
    "FBLogger",
    "adsCreateStoreThunkSelector",
    "adsPENavStateSelector",
    "gkx",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = (function (e) {
        function t() {
          for (var t, n = arguments.length, a = new Array(n), i = 0; i < n; i++)
            a[i] = arguments[i];
          return (
            (t = e.call.apply(e, [this].concat(a)) || this),
            (t.getSelector = r("adsCreateStoreThunkSelector")(
              babelHelpers.assertThisInitialized(t),
              t.get.bind(babelHelpers.assertThisInitialized(t)),
            )),
            (t.getStrong = function (e) {
              var n = o("AdsObjectTypeUtils").getObjectLevelFromAdLevel(e);
              if (n == null) return [];
              if (r("gkx")("24808") && t.__getCurrentAdObjectLevel() === n) {
                var a = t.__getCurrentSection();
                if (a == null) return [];
                var i = t.__getSelectedStrongIDs(a);
                return i.every(function (e) {
                  return o("AdsAdObjectIDUtils").isStrongAdObjectIDAtLevel(
                    e,
                    n,
                  );
                })
                  ? i
                  : [];
              }
              return o("AdsAdObjectIDUtils").fromFBIDsAndAdObjectLevel(
                t.get(e),
                n,
              );
            }),
            babelHelpers.assertThisInitialized(t) ||
              babelHelpers.assertThisInitialized(t)
          );
        }
        babelHelpers.inheritsLoose(t, e);
        var n = t.prototype;
        return (
          (n.__getStores = function () {
            var e = o("AdsPECampaignGroupSelectors").getAllSelector,
              t = o("AdsPECampaignSelectors").getAllSelector;
            return [r("AdsAccountStore")].concat(
              o("AdsPEAdgroupSelectors").getAllSelector_LEGACY.getStores(),
              e.getStores(),
              t.getStores(),
              r("adsPENavStateSelector").getStores(),
              o(
                "AdsPENavSectionToSelectionSelectorMap",
              ).selectedIDsSelector.getStores(),
              o(
                "AdsPENavSectionToSelectionSelectorMap",
              ).selectedStrongIDsSelector.getStores(),
              o(
                "AdsSelectionLevelSelectors",
              ).adsSelectionLevelSelector.getStores(),
            );
          }),
          (n.__getCurrentSection = function () {
            return r("adsPENavStateSelector")().section;
          }),
          (n.__getCurrentAdObjectLevel = function () {
            var e = r("adsPENavStateSelector")().section;
            return o("AdsSelectionLevelSelectors").adsSelectionLevelSelector(e);
          }),
          (n.__getSelectedIDs = function (t) {
            return o(
              "AdsPENavSectionToSelectionSelectorMap",
            ).selectedIDsSelector(t);
          }),
          (n.__getSelectedStrongIDs = function (t) {
            return o(
              "AdsPENavSectionToSelectionSelectorMap",
            ).selectedStrongIDsSelector(t);
          }),
          (n.__getSelectedObjects = function (t, n) {
            var e = null;
            e: {
              if (
                t === "L1" ||
                t === "L2" ||
                t === "L3" ||
                t === "PACKAGE_AD_CREATION" ||
                t === "CAMPAIGN_OVERVIEW"
              ) {
                e = this.__getCurrentAdObjectLevel();
                break e;
              }
              if (
                t === "ACCOUNT" ||
                t === "AD_SCRIPTS" ||
                t === "BUSINESS_VIEW_REPORT" ||
                t === "CREATIVES" ||
                t === "MANAGE_REPORTS" ||
                t === "OPPORTUNITIES" ||
                t === "VIEW_REPORT" ||
                t === "VIEW_SHARED_REPORT" ||
                t === "MCR_VIEW_REPORT" ||
                t === "PARTNER_TOOL_EXAMPLE" ||
                t === "PT_AUTO_ROUTING_EXAMPLE"
              ) {
                e = "campaign";
                break e;
              }
              {
                (r("FBLogger")("ads").mustfix(
                  "Unexpected nav section %s, defaulting to using the CAMPAIGN_GROUP level to compute the selected objects. This is probably not the behavior that you want.",
                  t,
                ),
                  (e = "campaign"));
                break e;
              }
            }
            var a = o("AdsPEAdgroupSelectors").getAllSelector_LEGACY,
              i = o("AdsPECampaignGroupSelectors").getAllSelector,
              l = o("AdsPECampaignSelectors").getAllSelector;
            return e === "ad"
              ? a()(n)
              : e === "ad_set"
                ? l()(n)
                : e === "campaign"
                  ? i()(n)
                  : s(!1, "level %s not supported", e);
          }),
          (n.__getCachedData = function (t, n) {
            s(0, 1537, this.constructor.name, "__getCachedData");
          }),
          t
        );
      })(r("AdsBaseDerivedSelectionStore")),
      c = new u(e || (e = r("AdsDataAtom")));
    l.default = c;
  },
  98,
);
