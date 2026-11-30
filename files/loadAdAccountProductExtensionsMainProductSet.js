__d(
  "loadAdAccountProductExtensionsMainProductSet",
  [
    "AdAccountCatalogProviderUtils",
    "AdToCatalogUtils",
    "AdsInterfacesLogger",
    "CatalogVertical",
    "PEFunnelLogger",
    "ProductSetAPIClientStoreDefault",
    "ProductSetAPIClientUtils",
    "performance",
    "uuidv4",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    async function s(t) {
      var n,
        a,
        i = o("AdToCatalogUtils").isPEDefaultingLatencyImprovementEnabled(!0)
          ? "pe_lat_q2_test"
          : "pe_lat_q2_control",
        l = t.hashCode(),
        s = r("uuidv4")();
      r("AdsInterfacesLogger").log({
        eventName: "pe_catalog_match_fetch",
        data:
          ((n = {}),
          (n.ad_account_id = t.adAccountID),
          (n.adgroup_id = t.adgroupID),
          (n.page_id = t.pageID),
          (n.pixel_id = t.pixelID),
          (n.subsequent_data = JSON.stringify({
            arm: i,
            key_hash: l,
            lookup_instance_id: s,
            request_source: t.requestSource,
            is_ctm_ad: t.isCTMAd,
            has_url: t.url != null && t.url !== "",
            is_latency_improvement_enabled_gk:
              o("AdToCatalogUtils").isPEDefaultingLatencyImprovementEnabled(!0),
          })),
          n),
      });
      var u = (e || (e = r("performance"))).now(),
        c = (a = t.requestSource) != null ? a : "PRODUCT_EXTENSIONS",
        d = null,
        m = null,
        p = null;
      try {
        var _;
        return (
          (d = await r(
            "ProductSetAPIClientStoreDefault",
          ).loadFirstEligibleFromAccount(
            t.adAccountID,
            null,
            [
              (_ = r("CatalogVertical")).COMMERCE,
              _.AUTOMOTIVE_MODELS,
              _.DESTINATIONS,
              _.FLIGHTS,
              _.HOME_LISTINGS,
              _.HOTELS,
              _.VEHICLE_OFFERS,
              _.VEHICLES,
            ],
            !1,
            !1,
            "default",
            !0,
            o(
              "AdAccountCatalogProviderUtils",
            ).getIsAllProductsProductSetOnlyWithLogging(
              t.requestSource,
              t.isEligibleForCtwaPe,
              t.isEligibleForCtdPe,
            ),
            t.url,
            t.pageID,
            t.pixelID,
            !0,
            c,
            t.isCTMAd,
            t.adgroupID,
            null,
            !1,
            null,
          )),
          d
        );
      } catch (e) {
        throw (
          (m =
            e != null && typeof e == "object" && e.constructor != null
              ? e.constructor.name
              : "Unknown"),
          (p =
            e instanceof
            o("ProductSetAPIClientUtils").NoEligibleProductSetsError
              ? "NO_MATCH"
              : "ERROR"),
          e
        );
      } finally {
        var f, g, h, y, C, b, v;
        if (
          (r("AdsInterfacesLogger").log({
            eventName: "pe_catalog_match_fetch_done",
            data:
              ((v = {}),
              (v.ad_account_id = t.adAccountID),
              (v.adgroup_id = t.adgroupID),
              (v.page_id = t.pageID),
              (v.pixel_id = t.pixelID),
              (v.product_set_id =
                (f = (g = d) == null ? void 0 : g.id) != null ? f : null),
              (v.subsequent_data = JSON.stringify({
                arm: i,
                key_hash: l,
                lookup_instance_id: s,
                latency_ms: (e || (e = r("performance"))).now() - u,
                catalog_id:
                  (h = (y = d) == null ? void 0 : y.catalogID) != null
                    ? h
                    : null,
                product_set_id:
                  (C = (b = d) == null ? void 0 : b.id) != null ? C : null,
                error_type: m,
                request_source: t.requestSource,
                is_latency_improvement_enabled_gk:
                  o("AdToCatalogUtils").isPEDefaultingLatencyImprovementEnabled(
                    !0,
                  ),
              })),
              v),
          }),
          c === "PRODUCT_EXTENSIONS")
        ) {
          var S, R, L;
          o("PEFunnelLogger").logPEJourneyA2CResult(t, {
            catalogID: (S = d) == null ? void 0 : S.catalogID,
            errorType: m,
            keyHash: l,
            lookupInstanceID: s,
            matchState:
              ((R = d) == null ? void 0 : R.catalogID) != null
                ? "MATCHED"
                : p != null
                  ? p
                  : "NO_MATCH",
            productSetID: (L = d) == null ? void 0 : L.id,
          });
        }
      }
    }
    l.loadAdAccountProductExtensionsMainProductSet = s;
  },
  98,
);
