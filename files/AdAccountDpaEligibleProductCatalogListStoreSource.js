__d(
  "AdAccountDpaEligibleProductCatalogListStoreSource",
  [
    "AdAccountDpaEligibleProductCatalogListStoreSourceLoadedQuery.graphql",
    "AdAccountDpaEligibleProductCatalogListStoreSourceQuery.graphql",
    "AdAccountDpaEligibleProductCatalogListUtil",
    "AdsManagerRelayClientStateUtils",
    "CatalogBusinessEventsLoggerHelper",
    "FBLogger",
    "LoadObject",
    "ReverseInteropStoreSourceBase",
    "amFetchPreloadedQuery",
    "err",
    "gkx",
    "justknobx",
    "promiseDone",
    "readQueryToLoadObject",
    "relay-runtime",
    "relay-runtime/store/RelayStoreUtils",
    "setImmediate",
    "updateLoadedAdAccountsClientSchema",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = 100,
      c =
        e !== void 0
          ? e
          : (e = n(
              "AdAccountDpaEligibleProductCatalogListStoreSourceQuery.graphql",
            )),
      d =
        s !== void 0
          ? s
          : (s = n(
              "AdAccountDpaEligibleProductCatalogListStoreSourceLoadedQuery.graphql",
            )),
      m = (function (e) {
        function t() {
          for (var t, n = arguments.length, r = new Array(n), o = 0; o < n; o++)
            r[o] = arguments[o];
          return (
            (t = e.call.apply(e, [this].concat(r)) || this),
            (t.$AdAccountDpaEligibleProductCatalogListStoreSource$p_1 =
              new Map()),
            (t.$AdAccountDpaEligibleProductCatalogListStoreSource$p_2 =
              new Map()),
            (t.$AdAccountDpaEligibleProductCatalogListStoreSource$p_3 =
              new Map()),
            (t.$AdAccountDpaEligibleProductCatalogListStoreSource$p_4 =
              new Map()),
            (t.$AdAccountDpaEligibleProductCatalogListStoreSource$p_5 = !1),
            babelHelpers.assertThisInitialized(t) ||
              babelHelpers.assertThisInitialized(t)
          );
        }
        babelHelpers.inheritsLoose(t, e);
        var n = t.prototype;
        return (
          (n.__getQuery = function () {
            return d;
          }),
          (n.__getVariables = function () {
            return { legacy_account_id: "", filters: [] };
          }),
          (n.__getGQLParams = function (t) {
            return {
              legacy_account_id: t.adAccountID,
              filters: t.filterInput
                ? this.$AdAccountDpaEligibleProductCatalogListStoreSource$p_6(
                    t.filterInput,
                  )
                : [],
              limit: t.limit,
              is_optimisation_enabled: !0,
              skip_user_tasks: !0,
              is_additional_cms_fields_enabled: !0,
              include_product_count_issues: !0,
              skip_unused_catalog_fields: r("gkx")("18904"),
            };
          }),
          (n.__fetchQuery = function (t, n, o) {
            var e = this;
            o === void 0 && (o = !1);
            var a = t[0],
              i =
                this.$AdAccountDpaEligibleProductCatalogListStoreSource$p_7(a),
              l =
                o && i
                  ? t.map(function (t) {
                      return e.__serializeKey(t);
                    })
                  : [];
            for (var s of l) {
              var u;
              this.$AdAccountDpaEligibleProductCatalogListStoreSource$p_2.set(
                s,
                ((u =
                  this.$AdAccountDpaEligibleProductCatalogListStoreSource$p_2.get(
                    s,
                  )) != null
                  ? u
                  : 0) + 1,
              );
            }
            o && i && this.addRefetchingKeys(t);
            var d = function () {
                for (var n of l) {
                  var r,
                    o =
                      (r =
                        e.$AdAccountDpaEligibleProductCatalogListStoreSource$p_2.get(
                          n,
                        )) != null
                        ? r
                        : 0;
                  o <= 1
                    ? e.$AdAccountDpaEligibleProductCatalogListStoreSource$p_2.delete(
                        n,
                      )
                    : e.$AdAccountDpaEligibleProductCatalogListStoreSource$p_2.set(
                        n,
                        o - 1,
                      );
                }
                e.removeRefetchingKeys(t);
              },
              m = function () {
                try {
                  return (
                    r("updateLoadedAdAccountsClientSchema")(
                      e.__environment,
                      a.adAccountID,
                    ),
                    r("amFetchPreloadedQuery")(
                      e.__environment,
                      c,
                      e.__getGQLParams(a),
                    ).toPromise()
                  );
                } catch (e) {
                  if (!i) throw e;
                  return Promise.reject(e);
                }
              },
              p = m().then(function (t) {
                var n, o, l, s;
                i &&
                  e.$AdAccountDpaEligibleProductCatalogListStoreSource$p_8(
                    a,
                    t,
                  );
                var u = (n = a.filterInput) == null ? void 0 : n.id,
                  c =
                    u != null &&
                    (t == null || (o = t.ad_account) == null
                      ? void 0
                      : o.dpa_eligible_product_catalogs.some(function (e) {
                          return e.id === u;
                        })) === !0;
                if (
                  i &&
                  a.retainCatalog === !0 &&
                  u != null &&
                  c &&
                  e.$AdAccountDpaEligibleProductCatalogListStoreSource$p_3.get(
                    a.adAccountID,
                  ) === u
                )
                  (e.rememberCatalogID(a.adAccountID, u),
                    e.appendToDefaultCatalogList(a.adAccountID, u));
                else if (u == null) {
                  var d;
                  e.$AdAccountDpaEligibleProductCatalogListStoreSource$p_9(
                    a.adAccountID,
                    Array.from(
                      (d =
                        e.$AdAccountDpaEligibleProductCatalogListStoreSource$p_1.get(
                          a.adAccountID,
                        )) != null
                        ? d
                        : [],
                    ),
                  );
                }
                var m =
                  (l =
                    t == null || (s = t.ad_account) == null
                      ? void 0
                      : s.dpa_eligible_product_catalogs) != null
                    ? l
                    : [];
                return (
                  i &&
                    u == null &&
                    m.some(function (t) {
                      return !e.$AdAccountDpaEligibleProductCatalogListStoreSource$p_10(
                        t.product_catalog_spec,
                      );
                    }) &&
                    r("FBLogger")("cpas").warn(
                      "Some catalog metadata could not be loaded",
                    ),
                  {
                    dpa_eligible_product_catalogs: (i
                      ? m.filter(function (t) {
                          return e.$AdAccountDpaEligibleProductCatalogListStoreSource$p_10(
                            t.product_catalog_spec,
                          );
                        })
                      : m
                    ).map(function (e) {
                      return babelHelpers.extends({}, e.product_catalog_spec);
                    }),
                  }
                );
              });
            r("promiseDone")(
              p,
              function () {
                (d(), e.notifyDataChange());
              },
              function (r) {
                (d(),
                  e.$AdAccountDpaEligibleProductCatalogListStoreSource$p_11(
                    a,
                    n,
                    r,
                  ),
                  e.handleFetchQueryError(t, n, r));
              },
            );
          }),
          (n.pinSelectedCatalogID = function (t, n) {
            r("justknobx")._("6903") ||
              (n == null
                ? this.$AdAccountDpaEligibleProductCatalogListStoreSource$p_3.delete(
                    t,
                  )
                : this.$AdAccountDpaEligibleProductCatalogListStoreSource$p_3.set(
                    t,
                    n,
                  ));
          }),
          (n.queueSelectedCatalog = function (t, n) {
            var e = this;
            (this.$AdAccountDpaEligibleProductCatalogListStoreSource$p_4.set(
              t,
              n,
            ),
              !this.$AdAccountDpaEligibleProductCatalogListStoreSource$p_5 &&
                ((this.$AdAccountDpaEligibleProductCatalogListStoreSource$p_5 =
                  !0),
                r("setImmediate")(function () {
                  e.$AdAccountDpaEligibleProductCatalogListStoreSource$p_5 = !1;
                  var t = Array.from(
                    e.$AdAccountDpaEligibleProductCatalogListStoreSource$p_4,
                  );
                  e.$AdAccountDpaEligibleProductCatalogListStoreSource$p_4.clear();
                  for (var n of t) {
                    var o = n[0],
                      a = n[1];
                    !r("justknobx")._("6903") &&
                      e.$AdAccountDpaEligibleProductCatalogListStoreSource$p_3.get(
                        o,
                      ) === a &&
                      (e.rememberCatalogID(o, a),
                      e.appendToDefaultCatalogList(o, a));
                  }
                })));
          }),
          (n.rememberCatalogID = function (t, n) {
            var e,
              o = this;
            if (!r("justknobx")._("6903")) {
              var a =
                (e =
                  this.$AdAccountDpaEligibleProductCatalogListStoreSource$p_1.get(
                    t,
                  )) != null
                  ? e
                  : new Set();
              (a.delete(n), a.add(n));
              for (
                var i = function () {
                  var e =
                      o.$AdAccountDpaEligibleProductCatalogListStoreSource$p_3.get(
                        t,
                      ),
                    n = Array.from(a).find(function (t) {
                      return t !== e;
                    });
                  if (n == null) return 1;
                  a.delete(n);
                };
                a.size > u && !i();
              );
              this.$AdAccountDpaEligibleProductCatalogListStoreSource$p_1.set(
                t,
                a,
              );
            }
          }),
          (n.appendToDefaultCatalogList = function (t, n) {
            this.$AdAccountDpaEligibleProductCatalogListStoreSource$p_9(t, [n]);
          }),
          (n.$AdAccountDpaEligibleProductCatalogListStoreSource$p_9 = function (
            t,
            n,
          ) {
            n.length === 0 ||
              r("justknobx")._("6903") ||
              o("relay-runtime").commitLocalUpdate(
                this.__environment,
                function (e) {
                  var r = e
                    .getRoot()
                    .getLinkedRecord("ad_account", { legacy_account_id: t });
                  if (r != null) {
                    var o = { filters: [], request_source: "DEFAULT" },
                      a = r.getLinkedRecords(
                        "dpa_eligible_product_catalogs",
                        o,
                      );
                    if (a != null) {
                      var i = new Set(
                          a.map(function (e) {
                            return e == null ? void 0 : e.getDataID();
                          }),
                        ),
                        l = [].concat(a);
                      for (var s of n) {
                        var u = e.get(s);
                        u != null && !i.has(s) && (i.add(s), l.push(u));
                      }
                      l.length !== a.length &&
                        r.setLinkedRecords(
                          l,
                          "dpa_eligible_product_catalogs",
                          o,
                        );
                    }
                  }
                },
              );
          }),
          (n.updateLoadedDPACatalogsClientSchema = function (t, n) {
            var e = o("relay-runtime/store/RelayStoreUtils").formatStorageKey(
              "dpa_eligible_product_catalogs",
              { filters: [], request_source: "DEFAULT" },
            );
            o("relay-runtime").commitLocalUpdate(
              this.__environment,
              function (r) {
                var a,
                  i =
                    (a = r.getRoot().getLinkedRecords("loaded_ad_accounts")) !=
                    null
                      ? a
                      : [];
                i.forEach(function (a) {
                  var i,
                    l =
                      (i = a == null ? void 0 : a.getLinkedRecords(e)) != null
                        ? i
                        : [];
                  (o("AdsManagerRelayClientStateUtils").createAndAppendRecords(
                    r,
                    t,
                    n,
                    l,
                  ),
                    a == null || a.setLinkedRecords(l, e));
                });
              },
            );
          }),
          (n.$AdAccountDpaEligibleProductCatalogListStoreSource$p_7 = function (
            t,
          ) {
            return t.forCPAS === !0 && !r("justknobx")._("6903");
          }),
          (n.__serializeKey = function (t) {
            return (
              "" +
              JSON.stringify(this.__getGQLParams(t)) +
              (t.forCPAS === !0 ? ":cpas" : "")
            );
          }),
          (n.__getCached = function (t, n) {
            var e = this,
              a = t.map(function (t) {
                var n,
                  a =
                    e.$AdAccountDpaEligibleProductCatalogListStoreSource$p_7(t);
                if (
                  a &&
                  (e.hasRefetchingKey(t) ||
                    ((n =
                      e.$AdAccountDpaEligibleProductCatalogListStoreSource$p_2.get(
                        e.__serializeKey(t),
                      )) != null
                      ? n
                      : 0) > 0)
                )
                  return {
                    key: t,
                    value: r("LoadObject").loading({ creatorModuleID: i.id }),
                  };
                if (a) {
                  var l = o("relay-runtime").createOperationDescriptor(
                    o("relay-runtime").getRequest(c),
                    e.__getGQLParams(t),
                  );
                  if (e.__environment.check(l).status === "missing")
                    return {
                      key: t,
                      value: r("LoadObject").loading({ creatorModuleID: i.id }),
                    };
                }
                var s = r("readQueryToLoadObject")(
                  e.__environment,
                  c,
                  e.__getGQLParams(t),
                  function (n) {
                    var r, o;
                    a &&
                      e.$AdAccountDpaEligibleProductCatalogListStoreSource$p_8(
                        t,
                        n,
                      );
                    var i =
                      n == null || (r = n.ad_account) == null
                        ? void 0
                        : r.dpa_eligible_product_catalogs;
                    return (o = a
                      ? i == null
                        ? void 0
                        : i.filter(function (t) {
                            return e.$AdAccountDpaEligibleProductCatalogListStoreSource$p_10(
                              t.product_catalog_spec,
                            );
                          })
                      : i) == null
                      ? void 0
                      : o.map(function (e) {
                          return babelHelpers.extends(
                            {},
                            e.product_catalog_spec,
                          );
                        });
                  },
                );
                return { key: t, value: s };
              });
            return a;
          }),
          (n.$AdAccountDpaEligibleProductCatalogListStoreSource$p_10 =
            function (t) {
              return (
                t != null &&
                typeof t == "object" &&
                "catalog" in t &&
                t.catalog != null
              );
            }),
          (n.$AdAccountDpaEligibleProductCatalogListStoreSource$p_8 = function (
            t,
            n,
          ) {
            var e,
              o,
              a = this,
              i = (e = t.filterInput) == null ? void 0 : e.id;
            if (
              i != null &&
              (n == null || (o = n.ad_account) == null
                ? void 0
                : o.dpa_eligible_product_catalogs.some(function (e) {
                    return (
                      e.id === i &&
                      !a.$AdAccountDpaEligibleProductCatalogListStoreSource$p_10(
                        e.product_catalog_spec,
                      )
                    );
                  })) === !0
            )
              throw r("err")("Catalog segment data could not be loaded");
          }),
          (n.$AdAccountDpaEligibleProductCatalogListStoreSource$p_6 = function (
            t,
          ) {
            var e = [{ field: "id", operator: "EQUAL", value: String(t.id) }];
            return e;
          }),
          (n.$AdAccountDpaEligibleProductCatalogListStoreSource$p_11 =
            function (t, n, a) {
              (r("CatalogBusinessEventsLoggerHelper")
                .getUnexpectedErrorLogger()
                .setEvent("catalog_selector_gql_fetch_failed")
                .setAdAccountID(t.adAccountID)
                .setActionData({
                  error: JSON.stringify(a),
                  store_type: "relay",
                  is_retry: t.retry.toString(),
                })
                .log(),
                !this.$AdAccountDpaEligibleProductCatalogListStoreSource$p_7(
                  t,
                ) &&
                  t.retry &&
                  !o(
                    "AdAccountDpaEligibleProductCatalogListUtil",
                  ).isTransientErrorCode(a) &&
                  this.__fetchQuery(
                    [babelHelpers.extends({}, t, { retry: !1, limit: 10 })],
                    n,
                  ));
            }),
          t
        );
      })(r("ReverseInteropStoreSourceBase"));
    l.default = m;
  },
  98,
);
