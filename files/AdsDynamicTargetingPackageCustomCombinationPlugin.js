__d(
  "AdsDynamicTargetingPackageCustomCombinationPlugin",
  [
    "fbt",
    "AdsAudienceBehaviorUtils",
    "AdsAudienceBehaviorWarnings",
    "AdsDynamicTargetingCategories",
    "AdsProductSetCreationSources",
    "AdsUniformValue",
    "CometPlaceholder.react",
    "DATargetingConsolidationUtils",
    "GeoBaseFormInputLayout.react",
    "GeoNotice.react",
    "GeoSpinner.react",
    "JSResource",
    "geoMargin",
    "getByPath",
    "lazyLoadComponent",
    "react",
    "vulture",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react")),
      c = r("lazyLoadComponent")(
        r("JSResource")("AdsDynamicTargetingCard.react").__setRef(
          "AdsDynamicTargetingPackageCustomCombinationPlugin",
        ),
      ),
      d = r("lazyLoadComponent")(
        r("JSResource")("AdsUEditorCampaignProductSetContainer.react").__setRef(
          "AdsDynamicTargetingPackageCustomCombinationPlugin",
        ),
      ),
      m = r("lazyLoadComponent")(
        r("JSResource")("AdsProductAudienceSection.react").__setRef(
          "AdsDynamicTargetingPackageCustomCombinationPlugin",
        ),
      );
    function p(e) {
      var t = e.onProductAudienceFieldsChange,
        n = e.onProductSetChange,
        a = e.productAudienceSpecs,
        i = e.productCatalogID;
      if (
        (r("vulture")("06PDF_wPCWssqdPYIl8lUOXfD8s="),
        a.length !== 1 ||
          !o("AdsAudienceBehaviorUtils").isAudienceSpecEditableInUI(a[0]))
      )
        return u.jsx(r("GeoNotice.react"), {
          "data-testid": void 0,
          status: "info",
          xstyle: r("geoMargin").top8,
          children: o(
            "AdsAudienceBehaviorWarnings",
          ).getUnsupportedAudienceSpecWarning(),
        });
      var l = new (r("AdsUniformValue"))(
        r("getByPath")(a[0], ["product_set_id"]),
      );
      return u.jsxs("div", {
        children: [
          u.jsx(r("GeoBaseFormInputLayout.react"), {
            label: s._(/*BTDS*/ ""),
            xstyle: r("geoMargin").vert12,
            children: function () {
              return u.jsx(d, {
                forceHideInstagramNotice: !0,
                isEnabled: new (r("AdsUniformValue"))(!0),
                onProductSetChange: n,
                productCatalogID: i,
                renderingSurface: "canvas_builder",
                selectedProductSetID: l,
                sourceSpec: r("AdsProductSetCreationSources")
                  .PRODUCT_AUDIENCE_SPECS,
              });
            },
          }),
          u.jsx("div", { className: "xso031l x1q0q8m5 x3ckiwt" }),
          u.jsx(m, { onChange: t, productAudienceSpec: a[0] }),
        ],
      });
    }
    p.displayName = p.name + " [from " + i.id + "]";
    var _ = {
        type: "dynamic_ads/targeting_package",
        key: "CUSTOM_COMBINATION",
        targetingCategory: r("AdsDynamicTargetingCategories").RETARGETING,
        shouldRender: function (t) {
          var e = t.bulkPromotedProductSet;
          return e instanceof r("AdsUniformValue");
        },
        renderCard: function (t) {
          return u.jsx(r("CometPlaceholder.react"), {
            fallback: u.jsx(r("GeoSpinner.react"), {
              center: !0,
              loggingName: i.id,
            }),
            name: i.id,
            children: u.jsx(c, {
              active:
                t.targetingType === "CUSTOM_COMBINATION" &&
                !o(
                  "DATargetingConsolidationUtils",
                ).getShouldDisableDATargetingOldUI(
                  t.daTargetingConsolidationCampaignType,
                ),
              bulkPromotedProductSet: t.bulkPromotedProductSet,
              content: u.jsx(p, babelHelpers.extends({}, t)),
              daTargetingConsolidationCampaignType:
                t.daTargetingConsolidationCampaignType,
              hasMarketingMessagesPlacement: t.hasMarketingMessagesPlacement,
              id: "CUSTOM_COMBINATION",
              isCustom: !0,
            }),
          });
        },
        defaultFields: [],
        shouldMatchPromotedProductSet: !1,
      },
      f = _;
    l.default = f;
  },
  226,
);
