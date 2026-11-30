__d(
  "AdsODAXStoreUtils",
  [
    "AdCampaignDestination",
    "AdsAPIObjectives",
    "AdsAdgroupSemanticFields",
    "AdsBusinessWhatsAppBusinessAccountProvider",
    "AdsCFFindEligiblePageStoreUtils",
    "AdsCampaignRecordAccessors",
    "AdsDaisyChainWhatsAppFromInstagramStore",
    "AdsDefaultPageDataProvider",
    "AdsLeadGenConversionValueExpressionUtils",
    "AdsLoadStateUtils_LEGACY",
    "AdsManagerIGLoginUtils",
    "AdsMessagesDefaultDestinationUtils",
    "AdsMutators",
    "AdsPageInstagramAccountStore_RELAY",
    "AdsPageStore",
    "AdsPromotedObjectTypes",
    "CTDSDDefaultingIGOnlyResponsiveFunnelLogger",
    "ValueAdjustmentRuleAdjustmentSignType",
    "adsCFGetPageStoreState_HACK",
    "immutable",
    "isCampaignEligibleForVAR",
    "isFalsey",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = new Set([
        (e = r("AdsPromotedObjectTypes")).IG_PROFILE_AND_FB_PAGE,
        e.PAGE,
        e.ON_AD,
        e.PHONE_CALL,
        e.MESSENGER,
        e.WEBSITE_AND_MESSAGES,
        e.LEAD_FORM_MESSENGER,
        e.LEAD_FROM_IG_DIRECT,
        e.WHATSAPP,
      ]);
    function u(e, t, n) {
      var o;
      if (
        !s.has(e) ||
        (t == null || (o = t.promoted_object) == null ? void 0 : o.page_id) !=
          null
      )
        return t;
      var a = _(n);
      return a == null || r("isFalsey")(a.id)
        ? t
        : r("AdsCampaignRecordAccessors").promoted_object.page_id.set(a.id, t);
    }
    function c(e, t, n, a) {
      return !o("AdsManagerIGLoginUtils").getIsIGLogin(e) ||
        t !== r("AdsAPIObjectives").OUTCOME_LEADS ||
        a == null ||
        (n !== r("AdsPromotedObjectTypes").PIXEL &&
          n !== r("AdsPromotedObjectTypes").WEBSITE_AND_INSTANT_FORM)
        ? !1
        : r("justknobx")._("1047");
    }
    function d(e, t, n, a, i, l, s, u) {
      var c;
      if (
        !o("isCampaignEligibleForVAR").isCampaignEligibleForVAR(
          e,
          t,
          n,
          a,
          i,
          !1,
          l == null ||
            (c = l.targeting) == null ||
            (c = c.device_platforms) == null
            ? void 0
            : c.toArray(),
          s,
          u,
        )
      ) {
        var d;
        return o("AdsMutators").chain(
          (d = r("AdsCampaignRecordAccessors")).value_rule_set_id.delete,
          d.value_adjustment_rule_collection_id.delete,
          d.value_rules_entry_point.delete,
          d.value_rules_spec.delete,
        )(l);
      }
      return l;
    }
    function m(e, t, n) {
      var o = _(n);
      if (o == null || r("isFalsey")(o.id)) return e;
      var a = e;
      return (
        r("AdsAdgroupSemanticFields").linkURL.isSupported(t, a) &&
          (a = r("AdsAdgroupSemanticFields").linkURL.set(t, a, o.link)),
        a
      );
    }
    function p(e, t) {
      var n = r("AdsAdgroupSemanticFields").pageID.get(t, e);
      if (n != null) return e;
      var o = _();
      return o == null || r("isFalsey")(o.id)
        ? e
        : r("AdsAdgroupSemanticFields").pageID.set(t, e, o.id);
    }
    function _(e) {
      var t = r("adsCFGetPageStoreState_HACK")();
      return o("AdsCFFindEligiblePageStoreUtils").findEligiblePage(t, e, !0);
    }
    function f(e, t, n, o, a, i) {
      var l, s;
      return (l =
        (s = g(e, t, n, o, a, i)) == null ? void 0 : s.defaultDestination) !=
        null
        ? l
        : r("AdCampaignDestination").UNDEFINED;
    }
    function g(e, t, n, a, i, l, s) {
      var u, c, d, m, p;
      s === void 0 && (s = !1);
      var _ = {
        adAccountID: e.account_id,
        source: "odax_smart_default",
        objective: t,
        conversionLocation: n,
        extraData: {
          apply_initial_creation_default: s.toString(),
          is_creation_package: l.toString(),
        },
      };
      if (
        (o(
          "CTDSDDefaultingIGOnlyResponsiveFunnelLogger",
        ).logCTDSDDefaultingIGOnlyResponsiveFunnelStep("odax_entered", _),
        o("AdsManagerIGLoginUtils").getIsIGLogin(e))
      )
        return (
          o(
            "CTDSDDefaultingIGOnlyResponsiveFunnelLogger",
          ).logCTDSDDefaultingIGOnlyResponsiveFunnelStep("odax_ig_login", _),
          {
            defaultDestination: r("AdCampaignDestination").INSTAGRAM_DIRECT,
            factor: o("AdsMessagesDefaultDestinationUtils").DefaultingFactor
              .PagelessAdvertiser,
          }
        );
      var f = e.account_id,
        g = e.capabilities,
        h = e.segment,
        y = r("AdsDefaultPageDataProvider")().get(f),
        C = (u = y.getValue()) == null ? void 0 : u.pageID;
      a != null && a !== C && (C = a);
      var b = r("adsCFGetPageStoreState_HACK")();
      if (C == null)
        return (
          o(
            "CTDSDDefaultingIGOnlyResponsiveFunnelLogger",
          ).logCTDSDDefaultingIGOnlyResponsiveFunnelStep(
            y.isLoading()
              ? "odax_default_page_loading"
              : y.hasError()
                ? "odax_default_page_error"
                : y.hasValue()
                  ? "odax_default_page_missing"
                  : "odax_default_page_empty",
            _,
          ),
          t === r("AdsAPIObjectives").OUTCOME_ENGAGEMENT &&
          n === r("AdsPromotedObjectTypes").MESSENGER &&
          (!b || b.size === 0)
            ? {
                defaultDestination: r("AdCampaignDestination").INSTAGRAM_DIRECT,
                factor: o("AdsMessagesDefaultDestinationUtils").DefaultingFactor
                  .NoDefaultOrFallbackPage,
              }
            : {
                defaultDestination: r("AdCampaignDestination").MESSENGER,
                factor: o("AdsMessagesDefaultDestinationUtils").DefaultingFactor
                  .NoDefaultOrFallbackPage,
              }
        );
      var v = r("AdsPageStore").getLoadObject(C).getValue();
      if (v == null)
        return (
          o(
            "CTDSDDefaultingIGOnlyResponsiveFunnelLogger",
          ).logCTDSDDefaultingIGOnlyResponsiveFunnelStep(
            "odax_page_not_loaded",
            babelHelpers.extends({}, _, { pageID: C }),
          ),
          null
        );
      var S = r("AdsPageInstagramAccountStore_RELAY").get(C),
        R = o("AdsMessagesDefaultDestinationUtils").pageHasIGAccountConnected(
          C,
          S,
        ),
        L = R.getValue() || !1,
        E = null,
        k = (c = e.business) == null ? void 0 : c.id;
      (k != null &&
        (E = r("AdsBusinessWhatsAppBusinessAccountProvider")()
          .get(k)
          .getValue()),
        (E =
          (d = E) == null
            ? void 0
            : d.filter(function (e) {
                return (
                  e.whatsAppNumberConnectionStatus === "linked".toUpperCase()
                );
              })));
      var I = r("AdsDaisyChainWhatsAppFromInstagramStore").get(C),
        T = o(
          "AdsMessagesDefaultDestinationUtils",
        ).getDefaultMessageDestinationResult(
          { segment: h, capabilities: g },
          v,
          L,
          t,
          n,
          i,
          l,
          E,
          I,
        );
      return s
        ? (m = o(
            "AdsMessagesDefaultDestinationUtils",
          ).getIGOnlyResponsiveCreationDefault(
            T.factor,
            v,
            o("AdsLoadStateUtils_LEGACY").isLoaded(S) &&
              ((p = S.instagram_accounts) == null ? void 0 : p.data.length) ===
                1 &&
              L,
            t,
            n,
            babelHelpers.extends({}, _, {
              extraData: babelHelpers.extends({}, _.extraData, {
                ig_connection_loading: R.isLoading().toString(),
                ig_connection_error: R.hasError().toString(),
                ig_connection_has_value: R.hasValue().toString(),
              }),
            }),
          )) != null
          ? m
          : T
        : (o(
            "CTDSDDefaultingIGOnlyResponsiveFunnelLogger",
          ).logCTDSDDefaultingIGOnlyResponsiveFunnelStep(
            "odax_initial_creation_default_skipped",
            babelHelpers.extends({}, _, { pageID: v.id }),
          ),
          T);
    }
    function h(e, t, n, a) {
      if (
        e &&
        t === r("AdsAPIObjectives").OUTCOME_LEADS &&
        n === r("AdsPromotedObjectTypes").WEBSITE_AND_PHONE_CALL &&
        o(
          "AdsLeadGenConversionValueExpressionUtils",
        ).isAccountEligibleForLeadGenConversionValueExpression()
      ) {
        var i = y(a);
        return i;
      }
      return r(
        "AdsCampaignRecordAccessors",
      ).conversion_value_expression_spec.delete(a);
    }
    function y(e) {
      var t = [];
      return (
        t.push({
          adjustment_sign: r("ValueAdjustmentRuleAdjustmentSignType").INCREASE,
          adjustment_weight: o("AdsLeadGenConversionValueExpressionUtils")
            .DEFAULT_WEBSITE_CONVERSION_ADJUSTMENT_WEIGHT,
          destination_type: r("AdCampaignDestination").WEBSITE,
        }),
        t.push({
          adjustment_sign: r("ValueAdjustmentRuleAdjustmentSignType").DECREASE,
          adjustment_weight: o("AdsLeadGenConversionValueExpressionUtils")
            .DEFAULT_PHONE_CALL_CONVERSION_ADJUSTMENT_WEIGHT,
          destination_type: r("AdCampaignDestination").PHONE_CALL,
        }),
        r("AdsCampaignRecordAccessors").conversion_value_expression_spec.set(
          r("immutable").fromJS(t),
          e,
        )
      );
    }
    ((l.maybeRetainOrDefaultPageID = u),
      (l.shouldDefaultIABPForWebsiteLeadAds = c),
      (l.maybeClearValueAdjustmentRuleCollectionID = d),
      (l.maybeSetDefaultPageLink = m),
      (l.maybeSetDefaultPageIDOnAdgroup = p),
      (l.getDefaultPage = _),
      (l.getMessagesMultiDestination = f),
      (l.getMessagesMultiDestinationResult = g),
      (l.maybeSetConversionValueExpressionSpec = h),
      (l.setCampaignConversionValueExpressionSpec = y));
  },
  98,
);
