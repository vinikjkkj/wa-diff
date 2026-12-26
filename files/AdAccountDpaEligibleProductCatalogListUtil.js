__d(
  "AdAccountDpaEligibleProductCatalogListUtil",
  [
    "AdAccountDpaEligibleProductCatalogListUtil_productCatalogSpec.graphql",
    "CatalogCapabilityStateUtils.facebook",
    "CatalogCapabilityUtils.facebook",
    "CatalogOriginalCreationSourceUtils.facebook",
    "CatalogSegmentType",
    "CatalogSegmentUseCase",
    "CommercePaymentProviders",
    "ItemCapabilityFeature",
    "ProductCatalogWebsiteOnboardingQualityBand",
    "ProductCatalogWebsiteOnboardingStatus",
    "ShopAds_Capability",
    "TypeCoercionUtils",
    "catalogConvertKeyValuePairsToMap",
    "getJSEnumKeySafe",
    "getJSEnumSafe",
    "relay-runtime",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(t) {
      var a,
        l,
        s,
        u,
        c,
        d,
        m,
        p,
        _,
        f,
        g,
        h,
        y,
        C,
        b,
        v,
        S,
        R,
        L,
        E,
        k,
        I,
        T,
        D,
        x,
        $,
        P,
        N,
        M,
        w,
        A,
        F,
        O,
        B,
        W = o("relay-runtime").readInlineData(
          e !== void 0
            ? e
            : (e = n(
                "AdAccountDpaEligibleProductCatalogListUtil_productCatalogSpec.graphql",
              )),
          t,
        );
      return {
        catalog: {
          business: o("TypeCoercionUtils").coerceNonMaybeValue(
            {
              id: o("TypeCoercionUtils").coerceEmptyStringToUndefined(
                (a = W.business) == null ? void 0 : a.id,
              ),
              name: o("TypeCoercionUtils").coerceEmptyStringToUndefined(
                (l = W.business) == null ? void 0 : l.name,
              ),
            },
            "business",
            i.id,
          ),
          capabilities: r("catalogConvertKeyValuePairsToMap")(
            W.capabilities_with_state
              .map(function (e) {
                var t = e.capability,
                  n = e.state,
                  r = o("CatalogCapabilityUtils.facebook").toJSEnum(t),
                  a = o("CatalogCapabilityStateUtils.facebook").toJSEnum(n);
                return r == null || a == null ? null : { key: r, value: a };
              })
              .filter(Boolean),
          ).toJS(),
          capability_features: o(
            "TypeCoercionUtils",
          ).coerceEmptyArrayToUndefined(
            W.capability_features.map(function (e) {
              return r("getJSEnumSafe")(r("ItemCapabilityFeature"), e);
            }),
          ),
          catalog_issues_for_da:
            (s =
              (u = W.catalog_issues_for_da) == null
                ? void 0
                : u.map(function (e) {
                    return { type: e.type };
                  })) != null
              ? s
              : [],
          catalog_item_type: W.catalog_item_type,
          catalog_segment_filter: void 0,
          catalog_segment_type: o("TypeCoercionUtils").coerceNonMaybeValue(
            r("getJSEnumSafe")(r("CatalogSegmentType"), W.catalog_segment_type),
            "catalog.catalog_segment_type",
            i.id,
          ),
          catalog_to_ad_account_relationship: o(
            "TypeCoercionUtils",
          ).coerceNonMaybeValue(
            (c = W.catalog_to_ad_account_relationship) == null
              ? void 0
              : c.toLowerCase(),
            "catalog.catalog_to_ad_account_relationship",
            i.id,
          ),
          commerce_merchant_settings: W.commerce_merchant_settings
            ? o("TypeCoercionUtils").coerceNonMaybeValue(
                {
                  application_id: o(
                    "TypeCoercionUtils",
                  ).coerceEmptyStringToUndefined(
                    (d = W.commerce_merchant_settings) == null ||
                      (d = d.application) == null
                      ? void 0
                      : d.id,
                  ),
                  id: o("TypeCoercionUtils").coerceNonMaybeValue(
                    (m = W.commerce_merchant_settings) == null ? void 0 : m.id,
                    "catalog.commerce_merchant_settings.id",
                    i.id,
                  ),
                  merchant_status: o("TypeCoercionUtils").coerceNonMaybeValue(
                    (p = W.commerce_merchant_settings) == null
                      ? void 0
                      : p.merchant_status,
                    "catalog.commerce_merchant_settings.merchant_status",
                    i.id,
                  ),
                  offsite_iab_checkout_enabled_countries:
                    (_ =
                      (f = W.commerce_merchant_settings) == null
                        ? void 0
                        : f.offsite_iab_checkout_enabled_countries) != null
                      ? _
                      : [],
                  onsite_checkout_enabled_countries:
                    (g =
                      (h = W.commerce_merchant_settings) == null
                        ? void 0
                        : h.onsite_checkout_enabled_countries) != null
                      ? g
                      : [],
                  onsite_checkout_enabled_for_shops_ads_supported_countries:
                    (y =
                      (C = W.commerce_merchant_settings) == null
                        ? void 0
                        : C.onsite_checkout_enabled_for_shops_ads_supported_countries) !=
                    null
                      ? y
                      : !1,
                  payment_provider:
                    ((b = W.commerce_merchant_settings) == null
                      ? void 0
                      : b.payment_provider) != null
                      ? o("TypeCoercionUtils").coerceNonMaybeValue(
                          Object.keys(r("CommercePaymentProviders")).find(
                            function (e) {
                              var t;
                              return (
                                r("CommercePaymentProviders")[e] ===
                                ((t = W.commerce_merchant_settings) == null
                                  ? void 0
                                  : t.payment_provider)
                              );
                            },
                          ),
                          "catalog.commerce_merchant_settings.payment_provider",
                          i.id,
                        )
                      : "UNKNOWN",
                  shop_ads_capabilities: o(
                    "TypeCoercionUtils",
                  ).coerceEmptyArrayToUndefined(
                    (v = W.commerce_merchant_settings) == null
                      ? void 0
                      : v.shop_ads_capabilities.map(function (e) {
                          return r("getJSEnumKeySafe")(
                            r("ShopAds_Capability"),
                            e,
                          );
                        }),
                  ),
                },
                "commerce_merchant_settings",
                i.id,
              )
            : void 0,
          cpas_ad_account_relationship: o(
            "TypeCoercionUtils",
          ).coerceNonMaybeValue(
            (S = W.cpas_ad_account_relationship) == null
              ? void 0
              : S.toLowerCase(),
            "catalog.cpas_ad_account_relationship",
            i.id,
          ),
          creation_source: W.original_creation_source
            ? o("CatalogOriginalCreationSourceUtils.facebook").toJSEnum(
                W.original_creation_source,
              )
            : void 0,
          da_pe_spend_28d: o("TypeCoercionUtils").coerceOptionalValue(
            W.da_pe_spend_28d,
          ),
          da_spend_28d: o("TypeCoercionUtils").coerceOptionalValue(
            W.da_spend_28d,
          ),
          external_event_sources: o(
            "TypeCoercionUtils",
          ).coerceObjectToUndefined({
            summary: {
              total_count: o("TypeCoercionUtils").coerceNumbertoZeroOrNumber(
                (R = W.connected_external_event_sources) == null
                  ? void 0
                  : R.count,
              ),
            },
          }),
          feed_count: 0,
          has_external_event_source_associated_skip_privacy: !1,
          has_issues: (L = W.has_issues_for_da) != null ? L : !1,
          id: o("TypeCoercionUtils").coerceNonMaybeValue(
            W.id,
            "catalog.id",
            i.id,
          ),
          last_used_in_ad: o("TypeCoercionUtils").coerceOptionalValue(
            W.last_used_in_ad,
          ),
          latest_impression_time: void 0,
          locations_page: void 0,
          name: o("TypeCoercionUtils").coerceEmptyStringToUndefined(W.name),
          page: o("TypeCoercionUtils").coerceObjectToUndefined({
            id: o("TypeCoercionUtils").coerceEmptyStringToUndefined(
              (E = W.page) == null ? void 0 : E.id,
            ),
            link: o("TypeCoercionUtils").coerceEmptyStringToUndefined(
              (k = W.page) == null ? void 0 : k.link,
            ),
            name: o("TypeCoercionUtils").coerceEmptyStringToUndefined(
              (I = W.page) == null ? void 0 : I.name,
            ),
          }),
          parent_catalog_id: o(
            "TypeCoercionUtils",
          ).coerceEmptyStringToUndefined(
            (T = W.parent_catalog) == null ? void 0 : T.id,
          ),
          product_count: void 0,
          smart_pixel_settings: void 0,
          source_app: o("TypeCoercionUtils").coerceObjectToUndefined({
            id: o("TypeCoercionUtils").coerceEmptyStringToUndefined(
              W.source_app_id,
            ),
          }),
          store_catalog_settings: W.store_catalog_settings
            ? {
                id: o("TypeCoercionUtils").coerceNonMaybeValue(
                  (D = W.store_catalog_settings) == null ? void 0 : D.id,
                  "catalog.store_catalog_settings.id",
                  i.id,
                ),
                page:
                  (x = W.store_catalog_settings) != null && x.page
                    ? {
                        id: o("TypeCoercionUtils").coerceNonMaybeValue(
                          ($ = W.store_catalog_settings) == null ||
                            ($ = $.page) == null
                            ? void 0
                            : $.id,
                          "catalog.store_catalog_settings.page.id",
                          i.id,
                        ),
                        name: o(
                          "TypeCoercionUtils",
                        ).coerceEmptyStringToUndefined(
                          (P = W.store_catalog_settings) == null ||
                            (P = P.page) == null
                            ? void 0
                            : P.name,
                        ),
                      }
                    : null,
              }
            : null,
          suggested_conversion_event:
            (N = W.suggested_conversion_event) != null ? N : void 0,
          user_tasks: o("TypeCoercionUtils").coerceObjectToUndefined({
            data: o("TypeCoercionUtils").coerceEmptyArrayToUndefined(
              (M =
                (w = W.user_tasks) == null
                  ? void 0
                  : w.data.map(function (e) {
                      var t, n, r, a;
                      return {
                        business: {
                          id: o("TypeCoercionUtils").coerceNonMaybeValue(
                            (t = e.business) == null ? void 0 : t.id,
                            "user_task.business.id",
                            i.id,
                          ),
                          name: o("TypeCoercionUtils").coerceNonMaybeValue(
                            (n = e.business) == null ? void 0 : n.name,
                            "user_task.business.name",
                            i.id,
                          ),
                        },
                        tasks:
                          (r =
                            (a = e.tasks) == null
                              ? void 0
                              : a.filter(Boolean)) != null
                            ? r
                            : [],
                      };
                    })) != null
                ? M
                : [],
            ),
          }),
          vertical: W.vertical,
          website_onboarding_settings: o(
            "TypeCoercionUtils",
          ).coerceObjectToUndefined({
            quality_band:
              (A = W.website_onboarding_settings) != null && A.quality_band
                ? r("getJSEnumSafe")(
                    r("ProductCatalogWebsiteOnboardingQualityBand"),
                    (F = W.website_onboarding_settings) == null
                      ? void 0
                      : F.quality_band,
                  )
                : void 0,
            status:
              (O = W.website_onboarding_settings) != null && O.state
                ? r("getJSEnumSafe")(
                    r("ProductCatalogWebsiteOnboardingStatus"),
                    (B = W.website_onboarding_settings) == null
                      ? void 0
                      : B.state,
                  )
                : void 0,
          }),
        },
        catalogSegmentUseCases: o(
          "TypeCoercionUtils",
        ).coerceEmptyArrayToUndefined(
          W.catalog_segment_use_cases.map(function (e) {
            return r("getJSEnumSafe")(r("CatalogSegmentUseCase"), e);
          }),
        ),
      };
    }
    var u = function (t) {
      var e = new Set(["1675004", "1357001", "1357004", "1357032"]);
      return Array.from(e).some(function (e) {
        var n;
        return (
          (t == null ? void 0 : t.message.includes("error " + e)) ||
          ((n = String(t == null ? void 0 : t.code)) == null
            ? void 0
            : n.includes(e))
        );
      });
    };
    ((l.coerceGraphQLSpecToGraphAPI = s), (l.isTransientErrorCode = u));
  },
  98,
);
