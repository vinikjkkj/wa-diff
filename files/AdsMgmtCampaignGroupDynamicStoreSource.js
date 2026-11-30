__d(
  "AdsMgmtCampaignGroupDynamicStoreSource",
  [
    "AdsManagerDynamicCampaignGroupQueryPreloadingConfig",
    "AdsMgmtCampaignGroupDynamicStoreSourceFieldErrorTier1V2Fragment.graphql",
    "AdsMgmtCampaignGroupDynamicStoreSourceFieldErrorTier1V2ServerQuery.graphql",
    "AdsMgmtCampaignGroupDynamicStoreSourceServerLoadedQuery.graphql",
    "AdsMgmtCampaignGroupDynamicStoreSourceTier1V2Fragment.graphql",
    "AdsMgmtCampaignGroupDynamicStoreSourceTier1V2ServerQuery.graphql",
    "AdsMgmtCampaignGroupDynamicStoreSourceTier2Fragment.graphql",
    "AdsMgmtCampaignGroupDynamicStoreSourceTier2ServerQuery.graphql",
    "AdsMgmtCampaignGroupDynamicStoreSourceTypeCheckFragment.graphql",
    "AdsMgmtCustomLabelTableValueArgs",
    "FBLogger",
    "LoadObject",
    "Random",
    "RelayHooks",
    "RelayModern",
    "ReverseInteropStoreSourceBase",
    "amFetchPreloadedQuery",
    "cr:16586",
    "err",
    "gkx",
    "isEmptyObject",
    "isFalsey",
    "isTruthy",
    "justknobx",
    "memoizeWithArgsByKey",
    "readClientFragment",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c,
      d,
      m,
      p,
      _,
      f = "loaded_campaign_groups",
      g = "AdCampaignGroup",
      h = r("gkx")("13203"),
      y = r("gkx")("4830"),
      C = ["custom_labels"],
      b = ["delivery_status"],
      v = [
        "adset_count",
        "campaign_structure_tree",
        "creative_diversity_data",
        "creative_diversity_label",
        "delivery_info",
        "effective_status",
        "incremental_conversion_optimization_config",
        "issues_info",
        "optimal_delivery_growth_opportunities",
      ],
      S =
        e !== void 0
          ? e
          : (e = n(
              "AdsMgmtCampaignGroupDynamicStoreSourceServerLoadedQuery.graphql",
            )),
      R =
        s !== void 0
          ? s
          : (s = n(
              "AdsMgmtCampaignGroupDynamicStoreSourceTypeCheckFragment.graphql",
            )),
      L =
        u !== void 0
          ? u
          : (u = n(
              "AdsMgmtCampaignGroupDynamicStoreSourceTier1V2ServerQuery.graphql",
            )),
      E =
        c !== void 0
          ? c
          : (c = n(
              "AdsMgmtCampaignGroupDynamicStoreSourceFieldErrorTier1V2ServerQuery.graphql",
            )),
      k = y ? E : L,
      I =
        d !== void 0
          ? d
          : (d = n(
              "AdsMgmtCampaignGroupDynamicStoreSourceTier2ServerQuery.graphql",
            )),
      T =
        m !== void 0
          ? m
          : (m = n(
              "AdsMgmtCampaignGroupDynamicStoreSourceTier1V2Fragment.graphql",
            )),
      D =
        p !== void 0
          ? p
          : (p = n(
              "AdsMgmtCampaignGroupDynamicStoreSourceFieldErrorTier1V2Fragment.graphql",
            )),
      x =
        _ !== void 0
          ? _
          : (_ = n(
              "AdsMgmtCampaignGroupDynamicStoreSourceTier2Fragment.graphql",
            )),
      $ = 10,
      P = (function (e) {
        function t() {
          for (var t, n = arguments.length, o = new Array(n), a = 0; a < n; a++)
            o[a] = arguments[a];
          return (
            (t = e.call.apply(e, [this].concat(o)) || this),
            (t.$AdsMgmtCampaignGroupDynamicStoreSource$p_1 = 0),
            (t.$AdsMgmtCampaignGroupDynamicStoreSource$p_10 = r(
              "memoizeWithArgsByKey",
            )(function () {
              for (
                var e = arguments.length, t = new Array(e), n = 0;
                n < e;
                n++
              )
                t[n] = arguments[n];
              if (t.every(r("isFalsey"))) return null;
              if (
                t.some(function (e) {
                  return e == null ? void 0 : e.isLoading();
                })
              )
                return r("LoadObject").loading({ creatorModuleID: i.id });
              var o =
                  t == null
                    ? void 0
                    : t.map(function (e) {
                        return e == null ? void 0 : e.getValue();
                      }),
                a = o.reduce(function (e, t) {
                  return babelHelpers.extends({}, e, t);
                }, {});
              return r("LoadObject").withValue(a, { creatorModuleID: i.id });
            })),
            babelHelpers.assertThisInitialized(t) ||
              babelHelpers.assertThisInitialized(t)
          );
        }
        babelHelpers.inheritsLoose(t, e);
        var a = t.prototype;
        return (
          (a.isTiered = function () {
            return !0;
          }),
          (a.getTierFields = function (t) {
            var e =
                n("cr:16586") != null &&
                this.$AdsMgmtCampaignGroupDynamicStoreSource$p_2(t),
              r = this.$AdsMgmtCampaignGroupDynamicStoreSource$p_3(t, b),
              o = this.$AdsMgmtCampaignGroupDynamicStoreSource$p_4(t),
              a = e ? C : [],
              i = r ? b : [],
              l = o ? v : [];
            return a.concat(i, l);
          }),
          (a.__getQuery = function () {
            return S;
          }),
          (a.__getVariables = function () {
            return {};
          }),
          (a.__fetchQuery = function (t, a, i) {
            var e = this;
            i === void 0 && (i = !1);
            var l = t.filter(function (e) {
              return r("isTruthy")(e) && e !== "null" && e !== "undefined";
            });
            if (l.length !== 0) {
              var s = t.every(function (t) {
                  return e.hasRefetchingKey(t);
                }),
                u = s ? "network-only" : "store-or-network";
              this.__createLoadingRecordsInRelayStore(l);
              var c = this.$AdsMgmtCampaignGroupDynamicStoreSource$p_2(a),
                d = this.$AdsMgmtCampaignGroupDynamicStoreSource$p_3(a, b),
                m = this.$AdsMgmtCampaignGroupDynamicStoreSource$p_4(a);
              (c &&
                n("cr:16586") != null &&
                n("cr:16586").fetchCustomLabels(this.__environment, l, u, {
                  next: function (n) {
                    var t = n.notReturnedIDs,
                      r = n.typeByError;
                    return e.$AdsMgmtCampaignGroupDynamicStoreSource$p_5(
                      l,
                      t,
                      r,
                    );
                  },
                  error: function (n) {
                    return e.$AdsMgmtCampaignGroupDynamicStoreSource$p_6(l, n);
                  },
                }),
                d &&
                  r("amFetchPreloadedQuery")(
                    this.__environment,
                    k,
                    { ids: l },
                    {
                      fetchPolicy: u,
                      networkCacheConfig: {
                        metadata: {
                          preloadingConfig: o(
                            "AdsManagerDynamicCampaignGroupQueryPreloadingConfig",
                          ).Tier1FieldsConfig,
                        },
                      },
                    },
                  ).subscribe({
                    next: function (n) {
                      return e.$AdsMgmtCampaignGroupDynamicStoreSource$p_7(
                        l,
                        b,
                        n,
                      );
                    },
                    error: function (n) {
                      l.length > 1 &&
                      e.$AdsMgmtCampaignGroupDynamicStoreSource$p_1 < $ &&
                      r("justknobx")._("7590")
                        ? l.forEach(function (t) {
                            return e.$AdsMgmtCampaignGroupDynamicStoreSource$p_8(
                              t,
                            );
                          })
                        : e.$AdsMgmtCampaignGroupDynamicStoreSource$p_9(
                            l,
                            n,
                            b,
                          );
                    },
                  }),
                m &&
                  r("amFetchPreloadedQuery")(
                    this.__environment,
                    I,
                    { ids: l },
                    {
                      fetchPolicy: u,
                      networkCacheConfig: {
                        metadata: {
                          preloadingConfig: o(
                            "AdsManagerDynamicCampaignGroupQueryPreloadingConfig",
                          ).Tier2FieldsConfig,
                        },
                      },
                    },
                  ).subscribe({
                    next: function (n) {
                      return e.$AdsMgmtCampaignGroupDynamicStoreSource$p_7(
                        l,
                        v,
                        n,
                      );
                    },
                    error: function (n) {
                      return e.$AdsMgmtCampaignGroupDynamicStoreSource$p_9(
                        l,
                        n,
                        v,
                      );
                    },
                  }));
            }
          }),
          (a.__getCached = function (t, o) {
            var e = this,
              a = this.$AdsMgmtCampaignGroupDynamicStoreSource$p_2(o),
              l = this.$AdsMgmtCampaignGroupDynamicStoreSource$p_3(o, b),
              s = this.$AdsMgmtCampaignGroupDynamicStoreSource$p_4(o),
              u =
                a && n("cr:16586") != null
                  ? t.map(function (t) {
                      return {
                        id: t,
                        value: n("cr:16586")
                          .readCustomLabels(e.__environment, t)
                          .mapValue(function (e) {
                            return e == null
                              ? null
                              : { custom_labels: e.custom_labels };
                          }),
                      };
                    })
                  : [],
              c = l
                ? y
                  ? t.map(function (t) {
                      return {
                        id: t,
                        value: r("readClientFragment")(
                          e.__environment,
                          E,
                          D,
                          { ids: [t] },
                          {},
                          t,
                          function (e) {
                            return e == null
                              ? void 0
                              : e.dynamic_ad_object_spec_tier1_v2;
                          },
                        ),
                      };
                    })
                  : t.map(function (t) {
                      return {
                        id: t,
                        value: r("readClientFragment")(
                          e.__environment,
                          L,
                          T,
                          { ids: [t] },
                          {},
                          t,
                          function (e) {
                            return e == null
                              ? void 0
                              : e.dynamic_ad_object_spec_tier1_v2;
                          },
                        ),
                      };
                    })
                : [],
              d = s
                ? t.map(function (t) {
                    return {
                      id: t,
                      value: r("readClientFragment")(
                        e.__environment,
                        I,
                        x,
                        { ids: [t] },
                        {},
                        t,
                        function (e) {
                          return e == null
                            ? void 0
                            : e.dynamic_ad_object_spec_tier2;
                        },
                      ),
                    };
                  })
                : [],
              m = new Map();
            (u.forEach(function (e) {
              var t = e.id,
                n = e.value;
              m.set(t, { customLabelsValue: n });
            }),
              c.forEach(function (e) {
                var t = e.id,
                  n = e.value,
                  r = m.get(t);
                m.set(t, babelHelpers.extends({}, r, { tier1V2Value: n }));
              }),
              d.forEach(function (e) {
                var t = e.id,
                  n = e.value,
                  r = m.get(t);
                m.set(t, babelHelpers.extends({}, r, { tier2Value: n }));
              }));
            var p = Array.from(m.entries()).map(function (t) {
                var n = t[0],
                  r = t[1],
                  o = r.customLabelsValue,
                  a = r.tier1V2Value,
                  i = r.tier2Value,
                  l = e.$AdsMgmtCampaignGroupDynamicStoreSource$p_10(
                    n,
                    o,
                    a,
                    i,
                  );
                return { key: n, value: l };
              }),
              _ = [],
              f = [],
              g = p
                .map(function (e) {
                  var t,
                    n = e.value;
                  return n != null && n.isEmpty()
                    ? (_.push(e.key), null)
                    : n != null &&
                        n.isDone() &&
                        r("isEmptyObject")(
                          (t = n == null ? void 0 : n.getValue()) != null
                            ? t
                            : {},
                        )
                      ? (f.push(e.key), null)
                      : e;
                })
                .filter(Boolean);
            return (
              _.length > 0 &&
                N(1, function () {
                  r("FBLogger")("relay_ads_manager", i.id).warn(
                    "empty result in loader for ids %s",
                    _.slice(0, 20).join(","),
                  );
                }),
              f.length > 0 &&
                N(1, function () {
                  r("FBLogger")("relay_ads_manager", i.id).warn(
                    "empty result value in loader for ids %s",
                    f.slice(0, 20).join(","),
                  );
                }),
              g
            );
          }),
          (a.__createLoadingRecordsInRelayStore = function (t) {
            var e = t.filter(function (e) {
              return r("isTruthy")(e) && e !== "null" && e !== "undefined";
            });
            e.length !== 0 && this.updateRecords(e, f, g);
          }),
          (a.__deleteRelayCacheRecords = function (t) {
            var e = "delivery_status",
              n = "incremental_conversion_optimization_config",
              r = "custom_labels";
            o("RelayModern").commitLocalUpdate(
              this.__environment,
              function (a) {
                var i,
                  l = (i = a.getRoot().getLinkedRecords(f)) != null ? i : [];
                for (var s of t) {
                  var u = a.get(s);
                  if ((u == null ? void 0 : u.getType()) === g) {
                    var c = u == null ? void 0 : u.getLinkedRecord(e);
                    c != null && (u == null || u.setValue(void 0, e));
                    var d = u == null ? void 0 : u.getLinkedRecord(n);
                    d != null && (u == null || u.setValue(void 0, n));
                    var m =
                      u == null
                        ? void 0
                        : u.getLinkedRecords(
                            r,
                            o("AdsMgmtCustomLabelTableValueArgs")
                              .CUSTOM_LABEL_TABLE_VALUE_ARGS,
                          );
                    m != null &&
                      (u == null ||
                        u.setValue(
                          void 0,
                          r,
                          o("AdsMgmtCustomLabelTableValueArgs")
                            .CUSTOM_LABEL_TABLE_VALUE_ARGS,
                        ));
                  }
                }
                a.getRoot().setLinkedRecords(l, f);
              },
            );
          }),
          (a.__shouldThrowOnFieldError = function () {
            return y;
          }),
          (a.$AdsMgmtCampaignGroupDynamicStoreSource$p_2 = function (t) {
            return this.$AdsMgmtCampaignGroupDynamicStoreSource$p_3(t, C);
          }),
          (a.$AdsMgmtCampaignGroupDynamicStoreSource$p_4 = function (t) {
            return this.$AdsMgmtCampaignGroupDynamicStoreSource$p_3(t, v);
          }),
          (a.$AdsMgmtCampaignGroupDynamicStoreSource$p_3 = function (t, n) {
            return t.some(function (e) {
              return n.includes(e);
            });
          }),
          (a.$AdsMgmtCampaignGroupDynamicStoreSource$p_8 = function (t) {
            var e = this;
            r("amFetchPreloadedQuery")(
              this.__environment,
              k,
              { ids: [t] },
              {
                fetchPolicy: "network-only",
                networkCacheConfig: { metadata: { retryDelays: [] } },
              },
            ).subscribe({
              next: function (r) {
                ((e.$AdsMgmtCampaignGroupDynamicStoreSource$p_1 = 0),
                  e.$AdsMgmtCampaignGroupDynamicStoreSource$p_7([t], b, r));
              },
              error: function (r) {
                (e.$AdsMgmtCampaignGroupDynamicStoreSource$p_1++,
                  e.$AdsMgmtCampaignGroupDynamicStoreSource$p_9([t], r, b));
              },
            });
          }),
          (a.$AdsMgmtCampaignGroupDynamicStoreSource$p_9 = function (t, n, o) {
            (r("FBLogger")("relay_ads_manager").warn(
              "Received error %s",
              n.message,
            ),
              this.handleFetchQueryError(t, o, n));
          }),
          (a.$AdsMgmtCampaignGroupDynamicStoreSource$p_7 = function (t, n, o) {
            this.removeRefetchingKeys(t);
            var e = o.nodes.filter(Boolean).map(function (e) {
                return e == null ? void 0 : e.id;
              }),
              a = t.filter(function (t) {
                return !e.includes(t);
              });
            if (
              a.length > 0 &&
              (this.$AdsMgmtCampaignGroupDynamicStoreSource$p_11(a),
              r("gkx")("8695"))
            ) {
              var i = this.$AdsMgmtCampaignGroupDynamicStoreSource$p_12(o, a);
              i != null &&
                this.$AdsMgmtCampaignGroupDynamicStoreSource$p_9(a, i, n);
            }
          }),
          (a.$AdsMgmtCampaignGroupDynamicStoreSource$p_12 = function (t, n) {
            var e = t.nodes
              .map(function (e) {
                var t = o("RelayHooks").readInlineData(R, e);
                return t;
              })
              .filter(function (e) {
                var t;
                return n.includes((t = e.node_id) != null ? t : "");
              })
              .map(function (e) {
                var t, n;
                return (
                  ((t = e.node_id) != null ? t : "") +
                  ":" +
                  ((n = e.__typename) != null ? n : "")
                );
              })
              .join(",");
            return e.length === 0
              ? null
              : r("err")(
                  "Correct Id/Type(s) missing from request, got Id/Type(s) %s",
                  e,
                );
          }),
          (a.$AdsMgmtCampaignGroupDynamicStoreSource$p_5 = function (t, n, o) {
            if ((this.removeRefetchingKeys(t), n.length !== 0)) {
              this.$AdsMgmtCampaignGroupDynamicStoreSource$p_11(n);
              var e =
                o.length > 0
                  ? r("err")(
                      "Correct Id/Type(s) missing from request, got Id/Type(s) %s",
                      o,
                    )
                  : r("err")(
                      "Custom Labels data missing for requested object(s)",
                    );
              (o.length > 0 &&
                r("gkx")("8695") &&
                r("FBLogger")("relay_ads_manager").warn(
                  "Received error %s",
                  e.message,
                ),
                this.handleFetchQueryError(n, C, e));
            }
          }),
          (a.$AdsMgmtCampaignGroupDynamicStoreSource$p_6 = function (t, n) {
            (r("FBLogger")("relay_ads_manager").warn(
              "Received error %s",
              n.message,
            ),
              this.handleFetchQueryError(t, C, n));
          }),
          (a.$AdsMgmtCampaignGroupDynamicStoreSource$p_11 = function (t) {
            o("RelayModern").commitLocalUpdate(
              this.__environment,
              function (e) {
                var n,
                  r = (n = e.getRoot().getLinkedRecords(f)) != null ? n : [],
                  o = function (t) {
                    r = r.filter(function (e) {
                      return (e == null ? void 0 : e.getDataID()) !== t;
                    });
                  };
                for (var a of t) o(a);
                e.getRoot().setLinkedRecords(r, f);
              },
            );
          }),
          t
        );
      })(r("ReverseInteropStoreSourceBase"));
    function N(e, t) {
      h ? r("Random").random() < e / 100 && t() : t();
    }
    l.default = P;
  },
  98,
);
