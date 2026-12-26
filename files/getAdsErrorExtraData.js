__d(
  "getAdsErrorExtraData",
  [
    "errorCode",
    "AdsAIUtils",
    "AdsAPIAdgroupPaths",
    "AdsAPICampaignPaths",
    "AdsActionableErrorCTAGatingUtils",
    "AdsBrandedContentErrorCTAUtils",
    "AdsBudgetUsabilityGKUtils",
    "AdsCampaignGroupBudgetRecoveryErrorPresentation",
    "AdsCampaignGroupBudgetRecoveryLogging",
    "AdsDraftForceDraftSyncDataAction",
    "AdsErrorCodeToActionableCTAMap",
    "AdsErrorCodeToExtraDataMap",
    "AdsErrorsCTAStrings",
    "AdsPageStore",
    "AdsStackedErrorsCardUtils",
    "AllowErrorCodesMAIBASitevarConfig.experimental",
    "BusinessIntegrityIGUserFeatureLimitedUtils",
    "JSResource",
    "MAIBAPBCContextualEntrypointGatingUtil",
    "MessagePageCTAUtils",
    "UsabilityFlow63Utils",
    "adsOpenCampaignEndDate",
    "adsOpenCampaignGroupBudgetSection",
    "adsStorePromiseAsyncGetForSyncStore",
    "gkx",
    "immutable",
    "isCampaignGroupBudgetRecoveryEligible",
    "justknobx",
    "lazyLoadComponent",
    "qex",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u = e || (e = o("react")),
      c = r("immutable").Map();
    function d(e, t, n) {
      c = c.merge(
        e.map(function (e, r) {
          return {
            errorDetails: e,
            condition: t,
            fallback: n == null ? void 0 : n.get(r),
          };
        }),
      );
    }
    d(
      r("immutable").Map([
        [
          1815199,
          { path: r("AdsAPIAdgroupPaths").CREATIVE.INSTAGRAM_ACTOR_ID },
        ],
        [
          1341012,
          { path: r("AdsAPIAdgroupPaths").CREATIVE.OBJECT_STORY_SPEC.PAGE_ID },
        ],
        [
          3858749,
          { path: r("AdsAPIAdgroupPaths").CREATIVE.OBJECT_STORY_SPEC.PAGE_ID },
        ],
        [
          1885499,
          { path: r("AdsAPIAdgroupPaths").CREATIVE.OBJECT_STORY_SPEC.PAGE_ID },
        ],
      ]),
      function () {
        return !0;
      },
    );
    var m = function (t) {
      var e,
        n,
        a,
        l = (e = t.pageIDs) == null ? void 0 : e[0],
        s = (n = t.adgroup) == null ? void 0 : n.id,
        u = (a = t.campaignGroup) == null ? void 0 : a.id;
      l != null &&
        r("adsStorePromiseAsyncGetForSyncStore")(
          r("AdsPageStore"),
          function () {
            return r("AdsPageStore").get(l.toString());
          },
        )
          .then(function (e) {
            if (e != null) {
              var t = e.access_token;
              if (t != null)
                return o("MessagePageCTAUtils").enableMessaging(
                  l.toString(),
                  t,
                );
            }
          })
          .then(function () {
            var e = [s, u].filter(Boolean);
            e.length > 0 &&
              r("AdsDraftForceDraftSyncDataAction").dispatch(
                { ids: e },
                {
                  line: "136",
                  module: "getAdsErrorExtraData.js",
                  moduleID: i.id,
                },
              );
          })
          .catch(function () {});
    };
    (d(
      r("immutable").Map([
        [
          1885187,
          {
            cta: r("AdsErrorsCTAStrings").ENABLE_PAGE_MESSAGING_CTA,
            customCTA: m,
            customCTAType: o("AdsStackedErrorsCardUtils").AdsErrorCustomCTAType
              .ONE_CLICK,
          },
        ],
        [
          1885186,
          {
            cta: r("AdsErrorsCTAStrings").ENABLE_PAGE_MESSAGING_CTA,
            customCTA: m,
            customCTAType: o("AdsStackedErrorsCardUtils").AdsErrorCustomCTAType
              .ONE_CLICK,
          },
        ],
      ]),
      function () {
        return r("gkx")("3647");
      },
    ),
      d(
        o("BusinessIntegrityIGUserFeatureLimitedUtils")
          .AdsErrorCodeToIGFeatureLimited,
        function () {
          return r("gkx")("25352");
        },
      ),
      d(
        r("immutable").Map([
          [
            2446493,
            {
              cta: r("AdsErrorsCTAStrings").CHANGE_DESTINATION,
              path: r("AdsAPICampaignPaths").DESTINATION_TYPE,
            },
          ],
          [
            2446410,
            {
              cta: r("AdsErrorsCTAStrings").SELECT_MEDIA_CTA,
              path: r("AdsAPIAdgroupPaths").CREATIVE.path,
            },
          ],
          [
            1885852,
            {
              cta: r("AdsErrorsCTAStrings").UPDATE_ADGROUP_CREATIVE_CTA,
              path: r("AdsAPIAdgroupPaths").CREATIVE.path,
            },
          ],
        ]),
        function () {
          return r("gkx")("7826");
        },
      ),
      d(
        r("immutable").Map([
          [
            2446149,
            {
              cta: r("AdsErrorsCTAStrings").EDIT_BUDGET_CTA,
              customCTA: r("adsOpenCampaignGroupBudgetSection"),
              customCTAType: o("AdsStackedErrorsCardUtils")
                .AdsErrorCustomCTAType.LINK,
              helpCenterID: "203183363050448",
            },
          ],
        ]),
        function () {
          return r("qex")._("3935") === !0;
        },
      ),
      d(
        r("immutable").Map([
          [
            3867021,
            {
              cta: o("AdsBrandedContentErrorCTAUtils").NOTIFY_TO_SWITCH_CTA,
              customCTAWithPromise: o(
                "AdsBrandedContentErrorCTAUtils",
              ).getCTAOnClick(3867021, !1, "nudge_convert_to_professional"),
              customCTAType: o("AdsStackedErrorsCardUtils")
                .AdsErrorCustomCTAType.ONE_CLICK,
            },
          ],
          [
            3867022,
            {
              cta: o("AdsBrandedContentErrorCTAUtils").NOTIFY_TO_SWITCH_CTA,
              customCTAWithPromise: o(
                "AdsBrandedContentErrorCTAUtils",
              ).getCTAOnClick(3867022, !1, "nudge_convert_to_professional"),
              customCTAType: o("AdsStackedErrorsCardUtils")
                .AdsErrorCustomCTAType.ONE_CLICK,
            },
          ],
        ]),
        function () {
          return r("qex")._("420") === !0;
        },
      ),
      d(
        r("immutable").Map([
          [
            o("AdsCampaignGroupBudgetRecoveryLogging")
              .CAMPAIGN_GROUP_BUDGET_TOO_LOW_ERROR_KEY,
            r("AdsCampaignGroupBudgetRecoveryErrorPresentation"),
          ],
        ]),
        r("isCampaignGroupBudgetRecoveryEligible"),
      ));
    var p = {
      cta: r("AdsErrorsCTAStrings").EDIT_SCHEDULE_CTA,
      customCTA: r("adsOpenCampaignEndDate"),
      customCTAType: o("AdsStackedErrorsCardUtils").AdsErrorCustomCTAType.LINK,
      path: r("AdsAPICampaignPaths").END_TIME,
    };
    function _() {
      return r("justknobx")._("6972");
    }
    (d(
      r("immutable").Map([
        [1487007, p],
        [3858750, p],
      ]),
      _,
      r("immutable").Map([
        [1487007, { path: r("AdsAPICampaignPaths").END_TIME }],
      ]),
    ),
      d(
        r("immutable").Map([
          [
            2446458,
            {
              cta: r("AdsErrorsCTAStrings").ADD_URL_CTA,
              path: r("AdsAPIAdgroupPaths").CREATIVE.OMNICHANNEL_LINK_SPEC.WEB
                .URL,
            },
          ],
          [
            2446461,
            {
              cta: r("AdsErrorsCTAStrings").ADD_URL_CTA,
              path: r("AdsAPIAdgroupPaths").CREATIVE.OMNICHANNEL_LINK_SPEC.WEB
                .URL,
            },
          ],
        ]),
        o("UsabilityFlow63Utils").is3COWebURLErrorImprovementsEnabled,
      ),
      d(
        o("AdsErrorCodeToActionableCTAMap").AdsErrorCodeToActionableCTA,
        o("AdsActionableErrorCTAGatingUtils").isActionableErrorCTAEnabled,
      ),
      d(
        o("AdsErrorCodeToActionableCTAMap").AdsErrorCodeToOtherActionableCTA,
        o("AdsActionableErrorCTAGatingUtils").isOtherActionableErrorCTAEnabled,
      ),
      d(
        o("AdsErrorCodeToActionableCTAMap")
          .AdsErrorCodeToBudgetScheduleActionableCTA,
        function () {
          return (
            o(
              "AdsBudgetUsabilityGKUtils",
            ).isEligibleForBudgetFlexUsabilityFlowWithoutExposure() &&
            o(
              "AdsActionableErrorCTAGatingUtils",
            ).isOtherActionableErrorCTAEnabled()
          );
        },
      ));
    function f() {
      return r("justknobx")._("6973");
    }
    d(
      r("immutable").Map([
        [1487164, { path: r("AdsAPICampaignPaths").DAILY_BUDGET }],
      ]),
      f,
    );
    function g(e) {
      var t,
        n = c.get(e);
      return n == null
        ? null
        : n.condition()
          ? n.errorDetails
          : (t = n.fallback) != null
            ? t
            : null;
    }
    function h(e) {
      var t,
        n = (t = r("AdsErrorCodeToExtraDataMap").get(e)) != null ? t : g(e);
      if (
        o(
          "MAIBAPBCContextualEntrypointGatingUtil",
        ).isPBCContextualEntrypointErrorCode(e) &&
        o(
          "MAIBAPBCContextualEntrypointGatingUtil",
        ).isAllocatedToPBCContextualEntrypointExperiment()
      )
        return n;
      var a =
        (n == null ? void 0 : n.secondaryCTA) == null &&
        typeof e == "number" &&
        r(
          "AllowErrorCodesMAIBASitevarConfig.experimental",
        ).error_codes.includes(e) &&
        o("AdsAIUtils").getIsAdsAIBetaM2AvailableOnCurrentSurface(
          "getAdsErrorExtraData",
        ) &&
        r("gkx")("19379");
      return a
        ? babelHelpers.extends({}, n != null ? n : {}, {
            secondaryCTA: r("AdsErrorsCTAStrings").GET_HELP,
            secondaryCTAType: o("AdsStackedErrorsCardUtils")
              .AdsErrorCustomCTAType.MODAL,
            secondaryCTARenderer: function (t) {
              var e = t.accountID,
                n = t.adgroup,
                o = t.adObjectLevel,
                a = t.campaignGroup,
                i = t.ctaVariant,
                l = t.error,
                s = t.inReviewMode,
                c = t.onBeforeActivation,
                d = t.pageIDs,
                m = r("lazyLoadComponent")(
                  r("JSResource")(
                    "AdsHelpTrayAdvertiserAIGetHelpCTA.react",
                  ).__setRef("getAdsErrorExtraData"),
                );
              return u.jsx(m, {
                accountID: e,
                adObjectLevel: o,
                adgroup: n,
                campaignGroup: a,
                ctaVariant: i,
                error: l,
                inReviewMode: s,
                onBeforeActivation: c,
                pageIDs: d,
              });
            },
          })
        : n;
    }
    ((l.createConditionalMapping = d), (l.getAdsErrorExtraData = h));
  },
  98,
);
