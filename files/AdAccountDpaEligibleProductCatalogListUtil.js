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
        W,
        q,
        U,
        V,
        H = o("relay-runtime").readInlineData(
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
                (a = H.business) == null ? void 0 : a.id,
              ),
              name: o("TypeCoercionUtils").coerceEmptyStringToUndefined(
                (l = H.business) == null ? void 0 : l.name,
              ),
            },
            "business",
            i.id,
          ),
          capabilities: r("catalogConvertKeyValuePairsToMap")(
            H.capabilities_with_state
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
            H.capability_features.map(function (e) {
              return r("getJSEnumSafe")(r("ItemCapabilityFeature"), e);
            }),
          ),
          catalog_issues_for_da:
            (s =
              (u = H.catalog_issues_for_da) == null
                ? void 0
                : u.map(function (e) {
                    return { type: e.type };
                  })) != null
              ? s
              : [],
          catalog_item_type: H.catalog_item_type,
          catalog_segment_filter:
            (c = H.catalog_segment_filter) != null ? c : void 0,
          catalog_segment_type: o("TypeCoercionUtils").coerceNonMaybeValue(
            r("getJSEnumSafe")(r("CatalogSegmentType"), H.catalog_segment_type),
            "catalog.catalog_segment_type",
            i.id,
          ),
          catalog_to_ad_account_relationship: o(
            "TypeCoercionUtils",
          ).coerceNonMaybeValue(
            (d = H.catalog_to_ad_account_relationship) == null
              ? void 0
              : d.toLowerCase(),
            "catalog.catalog_to_ad_account_relationship",
            i.id,
          ),
          commerce_merchant_settings: H.commerce_merchant_settings
            ? o("TypeCoercionUtils").coerceNonMaybeValue(
                {
                  application_id: o(
                    "TypeCoercionUtils",
                  ).coerceEmptyStringToUndefined(
                    (m = H.commerce_merchant_settings) == null ||
                      (m = m.application) == null
                      ? void 0
                      : m.id,
                  ),
                  id: o("TypeCoercionUtils").coerceNonMaybeValue(
                    (p = H.commerce_merchant_settings) == null ? void 0 : p.id,
                    "catalog.commerce_merchant_settings.id",
                    i.id,
                  ),
                  merchant_status: o("TypeCoercionUtils").coerceNonMaybeValue(
                    (_ = H.commerce_merchant_settings) == null
                      ? void 0
                      : _.merchant_status,
                    "catalog.commerce_merchant_settings.merchant_status",
                    i.id,
                  ),
                  offsite_iab_checkout_enabled_countries:
                    (f =
                      (g = H.commerce_merchant_settings) == null
                        ? void 0
                        : g.offsite_iab_checkout_enabled_countries) != null
                      ? f
                      : [],
                  onsite_checkout_enabled_countries:
                    (h =
                      (y = H.commerce_merchant_settings) == null
                        ? void 0
                        : y.onsite_checkout_enabled_countries) != null
                      ? h
                      : [],
                  onsite_checkout_enabled_for_shops_ads_supported_countries:
                    (C =
                      (b = H.commerce_merchant_settings) == null
                        ? void 0
                        : b.onsite_checkout_enabled_for_shops_ads_supported_countries) !=
                    null
                      ? C
                      : !1,
                  payment_provider:
                    ((v = H.commerce_merchant_settings) == null
                      ? void 0
                      : v.payment_provider) != null
                      ? o("TypeCoercionUtils").coerceNonMaybeValue(
                          Object.keys(r("CommercePaymentProviders")).find(
                            function (e) {
                              var t;
                              return (
                                r("CommercePaymentProviders")[e] ===
                                ((t = H.commerce_merchant_settings) == null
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
                    (S = H.commerce_merchant_settings) == null
                      ? void 0
                      : S.shop_ads_capabilities.map(function (e) {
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
            (R = H.cpas_ad_account_relationship) == null
              ? void 0
              : R.toLowerCase(),
            "catalog.cpas_ad_account_relationship",
            i.id,
          ),
          creation_source: H.original_creation_source
            ? o("CatalogOriginalCreationSourceUtils.facebook").toJSEnum(
                H.original_creation_source,
              )
            : void 0,
          da_pe_spend_28d: o("TypeCoercionUtils").coerceOptionalValue(
            H.da_pe_spend_28d,
          ),
          da_spend_28d: o("TypeCoercionUtils").coerceOptionalValue(
            H.da_spend_28d,
          ),
          external_event_sources: o(
            "TypeCoercionUtils",
          ).coerceObjectToUndefined({
            summary: {
              total_count: o("TypeCoercionUtils").coerceNumbertoZeroOrNumber(
                (L = H.connected_external_event_sources) == null
                  ? void 0
                  : L.count,
              ),
            },
          }),
          feed_count:
            (E = (k = H.feeds) == null ? void 0 : k.count) != null ? E : 0,
          has_external_event_source_associated_skip_privacy:
            (I = H.has_connected_event_sources) != null ? I : !1,
          has_issues: (T = H.has_issues_for_da) != null ? T : !1,
          id: o("TypeCoercionUtils").coerceNonMaybeValue(
            H.id,
            "catalog.id",
            i.id,
          ),
          last_used_in_ad: o("TypeCoercionUtils").coerceOptionalValue(
            H.last_used_in_ad,
          ),
          latest_impression_time: void 0,
          locations_page: void 0,
          name: o("TypeCoercionUtils").coerceEmptyStringToUndefined(H.name),
          page: o("TypeCoercionUtils").coerceObjectToUndefined({
            id: o("TypeCoercionUtils").coerceEmptyStringToUndefined(
              (D = H.page) == null ? void 0 : D.id,
            ),
            link: o("TypeCoercionUtils").coerceEmptyStringToUndefined(
              (x = H.page) == null ? void 0 : x.link,
            ),
            name: o("TypeCoercionUtils").coerceEmptyStringToUndefined(
              ($ = H.page) == null ? void 0 : $.name,
            ),
          }),
          parent_catalog_id: o(
            "TypeCoercionUtils",
          ).coerceEmptyStringToUndefined(
            (P = H.parent_catalog) == null ? void 0 : P.id,
          ),
          product_count: void 0,
          smart_pixel_settings: void 0,
          source_app: o("TypeCoercionUtils").coerceObjectToUndefined({
            id: o("TypeCoercionUtils").coerceEmptyStringToUndefined(
              H.source_app_id,
            ),
          }),
          store_catalog_settings: H.store_catalog_settings
            ? {
                id: o("TypeCoercionUtils").coerceNonMaybeValue(
                  (N = H.store_catalog_settings) == null ? void 0 : N.id,
                  "catalog.store_catalog_settings.id",
                  i.id,
                ),
                page:
                  (M = H.store_catalog_settings) != null && M.page
                    ? {
                        id: o("TypeCoercionUtils").coerceNonMaybeValue(
                          (w = H.store_catalog_settings) == null ||
                            (w = w.page) == null
                            ? void 0
                            : w.id,
                          "catalog.store_catalog_settings.page.id",
                          i.id,
                        ),
                        name: o(
                          "TypeCoercionUtils",
                        ).coerceEmptyStringToUndefined(
                          (A = H.store_catalog_settings) == null ||
                            (A = A.page) == null
                            ? void 0
                            : A.name,
                        ),
                      }
                    : null,
              }
            : null,
          suggested_conversion_event:
            (F = H.suggested_conversion_event) != null ? F : void 0,
          user_tasks: o("TypeCoercionUtils").coerceObjectToUndefined({
            data: o("TypeCoercionUtils").coerceEmptyArrayToUndefined(
              (O =
                (B = H.user_tasks) == null
                  ? void 0
                  : B.data.map(function (e) {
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
                ? O
                : [],
            ),
          }),
          vertical: H.vertical,
          website_onboarding_settings: o(
            "TypeCoercionUtils",
          ).coerceObjectToUndefined({
            quality_band:
              (W = H.website_onboarding_settings) != null && W.quality_band
                ? r("getJSEnumSafe")(
                    r("ProductCatalogWebsiteOnboardingQualityBand"),
                    (q = H.website_onboarding_settings) == null
                      ? void 0
                      : q.quality_band,
                  )
                : void 0,
            status:
              (U = H.website_onboarding_settings) != null && U.state
                ? r("getJSEnumSafe")(
                    r("ProductCatalogWebsiteOnboardingStatus"),
                    (V = H.website_onboarding_settings) == null
                      ? void 0
                      : V.state,
                  )
                : void 0,
          }),
        },
        catalogSegmentUseCases: o(
          "TypeCoercionUtils",
        ).coerceEmptyArrayToUndefined(
          H.catalog_segment_use_cases.map(function (e) {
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
