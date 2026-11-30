__d(
  "adsUEditorShopLevelActivationSelectors",
  [
    "LoadObject",
    "ShopsAdsShopLevelActivationCouponAlreadyAppliedToCampaignGroupProvider",
    "adsCreateSelector",
    "adsShopLevelActivationIdentitiesUtil",
    "adsUEditorSelectedCampaignGroupIDsSelector",
    "adsUEditorShopLevelActivationSAIPAdAccountExperienceInfoSelector",
    "isFalsey",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("adsCreateSelector")(
      [
        o("adsUEditorShopLevelActivationSAIPAdAccountExperienceInfoSelector")
          .shopLevelActivationSAIPExperienceLOSelector,
      ],
      function (t) {
        return s(t);
      },
      { name: i.id + ".adsUEditorShopLevelActivationExperienceSelector" },
    );
    function s(e) {
      return e.match({
        loading: function () {
          return null;
        },
        error: function () {
          return null;
        },
        loaded: function (t) {
          return t;
        },
      });
    }
    var u = r("adsCreateSelector")(
      [
        o("adsUEditorShopLevelActivationSAIPAdAccountExperienceInfoSelector")
          .shopLevelActivationSAIPExperiencesLOSelector,
      ],
      function (t) {
        return c(t);
      },
      { name: i.id + ".adsUEditorShopLevelActivationExperiencesSelector" },
    );
    function c(e) {
      return e.match({
        loading: function () {
          return [];
        },
        error: function () {
          return [];
        },
        loaded: function (t) {
          return t;
        },
      });
    }
    var d = r("adsCreateSelector")(
      [
        u,
        r(
          "ShopsAdsShopLevelActivationCouponAlreadyAppliedToCampaignGroupProvider",
        ).toFluxSelector(),
        o("adsUEditorSelectedCampaignGroupIDsSelector")
          .adsUEditorSelectedCampaignGroupIDsSelector,
      ],
      function (t, n, r) {
        var e = function () {
          var e;
          return (e = n.get(r[0]).getValue()) == null
            ? void 0
            : e.coupon_applied;
        };
        return m(t, e, r);
      },
      { name: i.id + ".canUseShopLevelActivationForCampaignGroupSelector" },
    );
    function m(e, t, n) {
      return r("isFalsey")(e) || e.length === 0 || n.length !== 1
        ? !1
        : t() !== !0;
    }
    function p(e) {
      return e == null ? null : { adAccountId: e };
    }
    function _(e, t, n, r) {
      return e == null || (t == null && n == null)
        ? null
        : {
            adAccountId: e,
            catalogId: n != null ? n : void 0,
            cmsId: t != null ? t : void 0,
          };
    }
    function f(e, t, n) {
      return !e || t == null
        ? r("LoadObject").empty({ creatorModuleID: i.id })
        : o(
            "adsShopLevelActivationIdentitiesUtil",
          ).getShopLevelActivationIdentitiesCouponInfo(n, t);
    }
    ((l.adsUEditorShopLevelActivationExperienceSelector = e),
      (l.adsUEditorShopLevelActivationExperiencesSelector = u),
      (l.adsUEditorShopLevelActivationExperiences = c),
      (l.canUseShopLevelActivationForCampaignGroupSelector = d),
      (l.canUseShopLevelActivationForCampaignGroup = m),
      (l.adsUEditorShopLevelActivationIdentitiesCouponInfoAdAccountFilter = p),
      (l.adsUEditorShopLevelActivationIdentitiesCouponInfoAllFilter = _),
      (l.adsUEditorShopLevelActivationAdAccountIdentitiesCouponInfo = f));
  },
  98,
);
