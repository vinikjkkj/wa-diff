__d(
  "CTMCatalogProductDataStore",
  [
    "AdsDataAtom",
    "CTMCatalogProductDataStoreLoadedQuery.graphql",
    "CTMCatalogProductDataStoreServerQuery.graphql",
    "CTWAAutogenCatalogFeatureGating",
    "FluxLoadObjectStore_RELAY",
    "LoadObject",
    "gkx",
    "memoizeByReference",
    "react-relay",
    "readQueryToLoadObject",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = [
        "expanded_ctwa_autogen_catalog_consent_status",
        "expanded_ctwa_autogen_catalog_default_opt_in_status",
        "expanded_ctwa_catalog_info",
        "expanded_ctwa_guidance_dismissal_count",
        "expanded_ctwa_is_auto_gen_catalog_eligible",
        "expanded_ctwa_is_x2p_catalog_selector_eligible",
        "expanded_ctwa_last_guidance_dismissed_time",
      ],
      s,
      u,
      c,
      d =
        s !== void 0
          ? s
          : (s = n("CTMCatalogProductDataStoreServerQuery.graphql")),
      m =
        u !== void 0
          ? u
          : (u = n("CTMCatalogProductDataStoreLoadedQuery.graphql"));
    function p(t) {
      var n = t.expanded_ctwa_autogen_catalog_consent_status,
        r = t.expanded_ctwa_autogen_catalog_default_opt_in_status,
        o = t.expanded_ctwa_catalog_info,
        a = t.expanded_ctwa_guidance_dismissal_count,
        i = t.expanded_ctwa_is_auto_gen_catalog_eligible,
        l = t.expanded_ctwa_is_x2p_catalog_selector_eligible,
        s = t.expanded_ctwa_last_guidance_dismissed_time,
        u = babelHelpers.objectWithoutPropertiesLoose(t, e);
      return u;
    }
    function _(e, t) {
      if (e == null) return null;
      if (t === "canonical") return p(e);
      var n = e.expanded_ctwa_catalog_info;
      return e.expanded_ctwa_is_x2p_catalog_selector_eligible !== !0 ||
        n == null ||
        n.autogen_use_case !==
          o("CTWAAutogenCatalogFeatureGating")
            .CTWA_AUTOGEN_CATALOG_NON_COMMERCE_USE_CASE
        ? p(e)
        : babelHelpers.extends({}, p(e), {
            ad_catalog_id: n.catalog_id,
            autogen_catalog_consent_status:
              e.expanded_ctwa_autogen_catalog_consent_status,
            autogen_catalog_default_opt_in_status:
              e.expanded_ctwa_autogen_catalog_default_opt_in_status,
            catalog_info:
              n == null
                ? null
                : {
                    autogen_use_case: n.autogen_use_case,
                    business_id: n.business_id,
                    catalog_id: n.catalog_id,
                    catalog_name: n.catalog_name,
                    original_creation_source: n.original_creation_source,
                    product_set:
                      n.product_set == null
                        ? null
                        : { id: n.product_set.id, name: n.product_set.name },
                    product_set_id: n.product_set_id,
                  },
            ctwa_guidance_dismissal_count:
              e.expanded_ctwa_guidance_dismissal_count,
            ctwa_last_guidance_dismissed_time:
              e.expanded_ctwa_last_guidance_dismissed_time,
            is_auto_gen_catalog_eligible:
              e.expanded_ctwa_is_auto_gen_catalog_eligible === !0,
            is_x2p_catalog_selector_eligible:
              e.expanded_ctwa_is_x2p_catalog_selector_eligible === !0,
          });
    }
    var f = r("memoizeByReference")(function (e) {
        return e.map(function (e) {
          return _(e, "canonical");
        });
      }),
      g = r("memoizeByReference")(function (e) {
        return e.map(function (e) {
          return _(e, "expanded_ctwa");
        });
      }),
      h = r("LoadObject").withValue(null, { creatorModuleID: i.id }),
      y = (function (e) {
        function t() {
          return (
            e.call(
              this,
              c || (c = r("AdsDataAtom")),
              void 0,
              void 0,
              function (e) {
                return function (n, r) {
                  e(n, r);
                };
              },
            ) || this
          );
        }
        babelHelpers.inheritsLoose(t, e);
        var n = t.prototype;
        return (
          (n.reduce = function (t, n) {
            return t;
          }),
          (n.getForCTM = function (t) {
            var e = this;
            return this.getForContext(function () {
              return e.get(t);
            }, "canonical");
          }),
          (n.getForContext = function (t, n) {
            if (n == null) return h;
            var e = t();
            return n === "canonical" ? f(e) : g(e);
          }),
          (n.__addIDToClientSchema = function (t) {
            var e = this.getRelayEnvironment();
            o("react-relay").commitLocalUpdate(e, function (e) {
              var n,
                o =
                  (n = e
                    .getRoot()
                    .getLinkedRecords("loaded_smc_product_catalog")) != null
                    ? n
                    : [],
                a = e.get(t);
              if (a == null) {
                var i = r("gkx")("27075") ? "Page" : "SMCProductCatalog",
                  l = e.create(t, i);
                o.push(l);
              } else
                o.some(function (e) {
                  return (e == null ? void 0 : e.getDataID()) === t;
                }) || o.push(a);
              e.getRoot().setLinkedRecords(o, "loaded_smc_product_catalog");
            });
          }),
          (n.__getVariables = function () {
            return {};
          }),
          (n.__getCachedFromRelayStore = function (t) {
            return r("readQueryToLoadObject")(
              this.getRelayEnvironment(),
              d,
              { page_id: t },
              function (e) {
                var t;
                return e == null || (t = e.page) == null
                  ? void 0
                  : t.smc_product_catalog;
              },
            );
          }),
          (n.__load = function (t) {
            var e = this,
              n = this.getRelayEnvironment();
            (this.__addIDToClientSchema(t),
              o("react-relay")
                .fetchQuery(
                  n,
                  d,
                  { page_id: t },
                  { fetchPolicy: "store-or-network" },
                )
                .subscribe({
                  error: function (r) {
                    return e.__handleErrors([t], r);
                  },
                }));
          }),
          (n.__getQuery = function () {
            return m;
          }),
          t
        );
      })(r("FluxLoadObjectStore_RELAY"));
    y.__moduleID = i.id;
    var C = new y();
    l.default = C;
  },
  98,
);
