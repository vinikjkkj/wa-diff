__d(
  "AdAccountDpaEligibleProductCatalogListStore_RELAY",
  [
    "AdAccountDpaEligibleProductCatalogListStoreSource",
    "AdsCPASInstantOnboardingCompletedActionFlux",
    "AdsDataAtom",
    "AdsLoadState_LEGACY",
    "Promise",
    "ReverseInteropStoreBase",
    "adsCreateStoreThunkSelector",
    "err",
    "gkx",
    "immutable",
    "justknobx",
    "memoize",
    "memoizeByReference",
    "promiseStoreGet",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = {
        dpa_eligible_product_catalogs: {
          catalog: {
            id: null,
            name: null,
            business: { id: null, name: null, profile_picture_url: null },
            capabilities_with_state: { capability: null, state: null },
            capability_features: null,
            catalog_segment_type: null,
            catalog_segment_filter: null,
            catalog_to_ad_account_relationship: null,
            cpas_ad_account_relationship: null,
            commerce_merchant_settings: {
              id: null,
              merchant_status: null,
              payment_provider: null,
              terms: null,
              application: { id: null },
              page: { id: null, name: null },
            },
            creator_user_id: null,
            creator_user_name: null,
            da_pe_spend_28d: null,
            da_spend_28d: null,
            original_creation_source: null,
            feeds: { count: null },
            has_connected_event_sources: null,
            has_issues_for_da: null,
            catalog_issues_for_da: { type: null },
            page: { id: null, name: null, link: null },
            suggested_conversion_event: null,
            connected_external_event_sources: { count: null },
            source_app: {
              application_category: null,
              name: null,
              id: null,
              url: null,
            },
            website_onboarding_settings: { state: null, quality_band: null },
            parent_catalog: { id: null },
            store_catalog_settings: {
              id: null,
              page: { id: null, name: null },
            },
            vertical: null,
          },
          catalogSegmentUseCases: null,
        },
      },
      c = "AdAccountDpaEligibleProductCatalogListStore.DATA_UPDATED.",
      d = (function (t) {
        function a() {
          var e,
            n = new (r("AdAccountDpaEligibleProductCatalogListStoreSource"))();
          return (
            (e =
              t.call(this, n, c, {
                nameDataUpdatedDispatch: function (t) {
                  return function (n, r) {
                    t(n, r);
                  };
                },
              }) || this),
            (e.$AdAccountDpaEligibleProductCatalogListStore_RELAY$p_2 =
              new Map()),
            (e.fluxGetSelectorWithIncludeFilter = r("memoize")(function () {
              return r("adsCreateStoreThunkSelector")(m, function (t, n) {
                return e.getWithFilter(t, n);
              });
            })),
            (e.fluxGetSelector = r("memoize")(function () {
              return r("adsCreateStoreThunkSelector")(m, function (t) {
                return e.getAll(t);
              });
            })),
            (e.$AdAccountDpaEligibleProductCatalogListStore_RELAY$p_1 = n),
            e
          );
        }
        babelHelpers.inheritsLoose(a, t);
        var i = a.prototype;
        return (
          (i.reduce = function (t, n) {
            var e = this,
              a = n.action;
            if (
              a != null &&
              a.actionType ===
                o("AdsCPASInstantOnboardingCompletedActionFlux").actionType
            ) {
              var i = a.adAccount;
              (s || (s = r("AdsDataAtom"))).addPostDispatchCallback(
                function () {
                  e.$AdAccountDpaEligibleProductCatalogListStore_RELAY$p_1.__fetchQuery(
                    [{ adAccountID: i.account_id, retry: !0 }],
                    Object.keys(u),
                  );
                },
              );
            }
            return t;
          }),
          (i.reload = function (t) {
            this.loadData([{ adAccountID: t, retry: !0 }], Object.keys(u), !0);
          }),
          (i.get = function (t) {
            return this.getSingleValue(t, u);
          }),
          (i.__serializeKey = function (t) {
            var e,
              n,
              r = t.filterInput != null ? JSON.stringify(t.filterInput) : "";
            return (
              "adAccountID:" +
              t.adAccountID +
              ",inputFilters:" +
              r +
              ((e = t.forCPAS) != null && e
                ? ",cpas,limit:" + ((n = t.limit) != null ? n : "")
                : "")
            );
          }),
          (i.includeCatalog = function (t, n) {
            r("justknobx")._("6903") ||
              (this.$AdAccountDpaEligibleProductCatalogListStore_RELAY$p_1.pinSelectedCatalogID(
                t,
                n,
              ),
              this.$AdAccountDpaEligibleProductCatalogListStore_RELAY$p_1.rememberCatalogID(
                t,
                n,
              ),
              this.$AdAccountDpaEligibleProductCatalogListStore_RELAY$p_1.appendToDefaultCatalogList(
                t,
                n,
              ),
              this.__clearLocalBaseCache(),
              this.getDataUpdatedAction(c).dispatch({}));
          }),
          (i.loadWithFilter = function (t, n, o, a) {
            var e = this;
            a === void 0 && (a = !1);
            var i = a && !r("justknobx")._("6903");
            return i
              ? this.$AdAccountDpaEligibleProductCatalogListStore_RELAY$p_4(
                  t,
                  n,
                  o,
                )
              : r("promiseStoreGet")(m, function () {
                  return m
                    .get({ adAccountID: t, filterInput: n, retry: !0 })
                    .map(function (t) {
                      var n = Array.isArray(t) ? t : [];
                      return n.map(function (t) {
                        return babelHelpers.extends(
                          {},
                          e.$AdAccountDpaEligibleProductCatalogListStore_RELAY$p_3(
                            t.catalog,
                          ),
                        );
                      });
                    });
                });
          }),
          (i.retryCatalogRecovery = function (o, a) {
            if (r("justknobx")._("6903"))
              return (e || (e = n("Promise"))).resolve([]);
            this.$AdAccountDpaEligibleProductCatalogListStore_RELAY$p_1.pinSelectedCatalogID(
              o,
              a,
            );
            var t = { adAccountID: o, retry: !0, forCPAS: !0 };
            return (
              this.get(t).hasError() &&
                (this.__clearLocalBaseCache(),
                this.loadData([t], Object.keys(u), !0)),
              this.$AdAccountDpaEligibleProductCatalogListStore_RELAY$p_4(
                o,
                { id: a },
                1,
                !0,
                !0,
              )
            );
          }),
          (i.$AdAccountDpaEligibleProductCatalogListStore_RELAY$p_4 = function (
            t,
            n,
            o,
            a,
            i,
          ) {
            var e = this;
            (a === void 0 && (a = !1), i === void 0 && (i = !1));
            var l = {
                adAccountID: t,
                filterInput: n,
                limit: o,
                retry: !0,
                forCPAS: !0,
                retainCatalog: i,
              },
              s = this.get(l);
            return (
              (s.hasError() || (a && s.hasValue())) &&
                (this.__clearLocalBaseCache(),
                this.loadData([l], Object.keys(u), !0)),
              r("promiseStoreGet")(m, function () {
                return m.get(l);
              }).then(function (t) {
                var o = Array.isArray(t) ? t : [];
                if (
                  n.id != null &&
                  o.some(function (e) {
                    return e.catalog == null;
                  })
                )
                  throw r("err")("Catalog segment data could not be loaded");
                return o
                  .filter(function (e) {
                    return e.catalog != null;
                  })
                  .map(function (t) {
                    return e.$AdAccountDpaEligibleProductCatalogListStore_RELAY$p_3(
                      t.catalog,
                    );
                  });
              })
            );
          }),
          (i.getAll = function (t, n) {
            var e = this;
            n === void 0 && (n = !1);
            var o = n && !r("justknobx")._("6903");
            return m
              .get({ adAccountID: t, retry: !0, forCPAS: o })
              .map(function (t) {
                var n = Array.isArray(t)
                  ? t.filter(function (e) {
                      return o ? e.catalog != null : e.catalog !== void 0;
                    })
                  : [];
                return e.$AdAccountDpaEligibleProductCatalogListStore_RELAY$p_5(
                  n,
                );
              });
          }),
          (i.getWithFilter = function (t, n, o) {
            var e, a;
            if ((o === void 0 && (o = !1), !o || r("justknobx")._("6903")))
              return this.$AdAccountDpaEligibleProductCatalogListStore_RELAY$p_6(
                t,
                n,
              );
            var i = this.getAll(t, !0),
              l = n.id;
            if (
              (this.$AdAccountDpaEligibleProductCatalogListStore_RELAY$p_1.pinSelectedCatalogID(
                t,
                l === "" ? null : l,
              ),
              i.isLoadingOrEmpty() || i.hasError())
            )
              return i;
            (l != null &&
              ((e = i.getValue()) == null
                ? void 0
                : e.some(function (e) {
                    return e.catalog.id === l;
                  })) === !0 &&
              this.$AdAccountDpaEligibleProductCatalogListStore_RELAY$p_1.rememberCatalogID(
                t,
                l,
              ),
              r("gkx")("5472"));
            var s =
              l != null &&
              l !== "" &&
              !(
                (a = i.getValue()) != null &&
                a.find(function (e) {
                  return e.catalog.id === l;
                })
              );
            if (s && l != null) {
              var u = i.getValue() || r("immutable").List(),
                c = m.get({
                  adAccountID: t,
                  filterInput: n,
                  limit: 1,
                  retry: !0,
                  forCPAS: !0,
                  retainCatalog: !0,
                });
              if (c.hasError()) return i.setError(c.getErrorEnforcing());
              var d = c.getValue();
              return c.hasValue()
                ? (Array.isArray(d) &&
                    d.some(function (e) {
                      var t;
                      return ((t = e.catalog) == null ? void 0 : t.id) === l;
                    }) &&
                    (this.$AdAccountDpaEligibleProductCatalogListStore_RELAY$p_1.rememberCatalogID(
                      t,
                      l,
                    ),
                    this.$AdAccountDpaEligibleProductCatalogListStore_RELAY$p_1.queueSelectedCatalog(
                      t,
                      l,
                    )),
                  i.setError(
                    r("err")("Catalog segment data could not be loaded"),
                  ))
                : c.map(function () {
                    return u;
                  });
            }
            return i;
          }),
          (i.$AdAccountDpaEligibleProductCatalogListStore_RELAY$p_6 = function (
            t,
            n,
          ) {
            var e,
              o,
              a = this,
              i = this.getAll(t),
              l =
                (e =
                  this.$AdAccountDpaEligibleProductCatalogListStore_RELAY$p_2.get(
                    t,
                  )) != null
                  ? e
                  : r("immutable").Set(),
              s = n.id;
            r("gkx")("5472");
            var u =
              s != null &&
              s !== "" &&
              !(
                (o = i.getValue()) != null &&
                o.find(function (e) {
                  return e.catalog.id === s;
                })
              );
            if (u && s != null) {
              var c = i.getValue() || r("immutable").List();
              return (
                l.has(s) ||
                  ((l = l.add(s)),
                  this.$AdAccountDpaEligibleProductCatalogListStore_RELAY$p_2.set(
                    t,
                    l,
                  ),
                  this.$AdAccountDpaEligibleProductCatalogListStore_RELAY$p_1.updateLoadedDPACatalogsClientSchema(
                    [s],
                    "ProductCatalog",
                  )),
                m
                  .get({ adAccountID: t, filterInput: n, retry: !0 })
                  .map(function (e) {
                    var t = Array.isArray(e) ? e : [];
                    return c.merge(
                      a.$AdAccountDpaEligibleProductCatalogListStore_RELAY$p_5(
                        t,
                      ),
                    );
                  })
              );
            }
            return i;
          }),
          (i.$AdAccountDpaEligibleProductCatalogListStore_RELAY$p_3 = function (
            t,
          ) {
            var e, n;
            return babelHelpers.extends({}, t, {
              loadState: r("AdsLoadState_LEGACY").LOADED,
              capabilities: (e = t.capabilities) != null ? e : {},
              capability_features: (n = t.capability_features) != null ? n : [],
            });
          }),
          (i.$AdAccountDpaEligibleProductCatalogListStore_RELAY$p_5 = function (
            t,
          ) {
            var e = this;
            return r("memoizeByReference")(function (t) {
              return r("immutable").List(
                t.map(function (t) {
                  return {
                    catalog:
                      e.$AdAccountDpaEligibleProductCatalogListStore_RELAY$p_3(
                        t.catalog,
                      ),
                    catalogSegmentUseCases: t.catalogSegmentUseCases,
                  };
                }),
              );
            })(t);
          }),
          a
        );
      })(r("ReverseInteropStoreBase"));
    d.__moduleID = i.id;
    var m = new d(),
      p = m;
    l.default = p;
  },
  98,
);
