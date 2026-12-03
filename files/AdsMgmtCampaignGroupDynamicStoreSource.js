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
    "AdsMgmtCustomLabelsRuntimeJSResource",
    "FBLogger",
    "LoadObject",
    "Random",
    "RelayHooks",
    "RelayModern",
    "ReverseInteropStoreSourceBase",
    "amFetchPreloadedQuery",
    "err",
    "gkx",
    "isEmptyObject",
    "isFalsey",
    "isTruthy",
    "justknobx",
    "memoizeWithArgsByKey",
    "observeRuntimeType",
    "readClientFragment",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u, c, d, m, p, _;
    function f() {
      var e;
      return (e = r(
        "AdsMgmtCustomLabelsRuntimeJSResource",
      ).getModuleIfRequireable()) == null
        ? void 0
        : e.AdsMgmtCampaignGroupDynamicStoreSourceCustomLabels;
    }
    var g = "loaded_campaign_groups",
      h = "AdCampaignGroup",
      y = r("gkx")("13203"),
      C = r("gkx")("4830"),
      b = ["custom_labels"],
      v = ["delivery_status"],
      S = [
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
      R =
        e !== void 0
          ? e
          : (e = n(
              "AdsMgmtCampaignGroupDynamicStoreSourceServerLoadedQuery.graphql",
            )),
      L =
        s !== void 0
          ? s
          : (s = n(
              "AdsMgmtCampaignGroupDynamicStoreSourceTypeCheckFragment.graphql",
            )),
      E =
        u !== void 0
          ? u
          : (u = n(
              "AdsMgmtCampaignGroupDynamicStoreSourceTier1V2ServerQuery.graphql",
            )),
      k =
        c !== void 0
          ? c
          : (c = n(
              "AdsMgmtCampaignGroupDynamicStoreSourceFieldErrorTier1V2ServerQuery.graphql",
            )),
      I = C ? k : E,
      T =
        d !== void 0
          ? d
          : (d = n(
              "AdsMgmtCampaignGroupDynamicStoreSourceTier2ServerQuery.graphql",
            )),
      D =
        m !== void 0
          ? m
          : (m = n(
              "AdsMgmtCampaignGroupDynamicStoreSourceTier1V2Fragment.graphql",
            )),
      x =
        p !== void 0
          ? p
          : (p = n(
              "AdsMgmtCampaignGroupDynamicStoreSourceFieldErrorTier1V2Fragment.graphql",
            )),
      $ =
        _ !== void 0
          ? _
          : (_ = n(
              "AdsMgmtCampaignGroupDynamicStoreSourceTier2Fragment.graphql",
            )),
      P = 10,
      N = (function (e) {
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
              if (
                (r("observeRuntimeType")(
                  t,
                  "AdsMgmtCampaignGroupDynamicStoreSource.#mergeTierReadValues.tierValues",
                ),
                t.every(r("isFalsey")))
              )
                return r("observeRuntimeType")(
                  null,
                  "AdsMgmtCampaignGroupDynamicStoreSource.#mergeTierReadValues.return",
                );
              if (
                t.some(function (e) {
                  return e == null ? void 0 : e.isLoading();
                })
              )
                return r("observeRuntimeType")(
                  r("LoadObject").loading({ creatorModuleID: i.id }),
                  "AdsMgmtCampaignGroupDynamicStoreSource.#mergeTierReadValues.return",
                );
              var o =
                  t == null
                    ? void 0
                    : t.map(function (e) {
                        return e == null ? void 0 : e.getValue();
                      }),
                a = o.reduce(function (e, t) {
                  return (
                    r("observeRuntimeType")(
                      e,
                      "AdsMgmtCampaignGroupDynamicStoreSource.#mergeTierReadValues.valuesObject.acc",
                    ),
                    r("observeRuntimeType")(
                      t,
                      "AdsMgmtCampaignGroupDynamicStoreSource.#mergeTierReadValues.valuesObject.value",
                    ),
                    babelHelpers.extends({}, e, t)
                  );
                }, {});
              return r("observeRuntimeType")(
                r("LoadObject").withValue(a, { creatorModuleID: i.id }),
                "AdsMgmtCampaignGroupDynamicStoreSource.#mergeTierReadValues.return",
              );
            })),
            babelHelpers.assertThisInitialized(t) ||
              babelHelpers.assertThisInitialized(t)
          );
        }
        babelHelpers.inheritsLoose(t, e);
        var n = t.prototype;
        return (
          (n.isTiered = function () {
            return !0;
          }),
          (n.getTierFields = function (t) {
            r("observeRuntimeType")(
              t,
              "AdsMgmtCampaignGroupDynamicStoreSource.getTierFields.fields",
            );
            var e =
                f() != null &&
                this.$AdsMgmtCampaignGroupDynamicStoreSource$p_2(t),
              n = this.$AdsMgmtCampaignGroupDynamicStoreSource$p_3(t, v),
              o = this.$AdsMgmtCampaignGroupDynamicStoreSource$p_4(t),
              a = e ? b : [],
              i = n ? v : [],
              l = o ? S : [];
            return r("observeRuntimeType")(
              a.concat(i, l),
              "AdsMgmtCampaignGroupDynamicStoreSource.getTierFields.return",
            );
          }),
          (n.__getQuery = function () {
            return r("observeRuntimeType")(
              R,
              "AdsMgmtCampaignGroupDynamicStoreSource.__getQuery.return",
            );
          }),
          (n.__getVariables = function () {
            return {};
          }),
          (n.__fetchQuery = function (t, n, a) {
            var e = this;
            (a === void 0 && (a = !1),
              r("observeRuntimeType")(
                t,
                "AdsMgmtCampaignGroupDynamicStoreSource.__fetchQuery.keys",
              ),
              r("observeRuntimeType")(
                n,
                "AdsMgmtCampaignGroupDynamicStoreSource.__fetchQuery.fields",
              ));
            var i = t.filter(function (e) {
              return r("isTruthy")(e) && e !== "null" && e !== "undefined";
            });
            if (i.length !== 0) {
              var l = t.every(function (t) {
                  return e.hasRefetchingKey(t);
                }),
                s = l ? "network-only" : "store-or-network";
              this.__createLoadingRecordsInRelayStore(i);
              var u = this.$AdsMgmtCampaignGroupDynamicStoreSource$p_2(n),
                c = this.$AdsMgmtCampaignGroupDynamicStoreSource$p_3(n, v),
                d = this.$AdsMgmtCampaignGroupDynamicStoreSource$p_4(n),
                m = f();
              (u &&
                m != null &&
                m.fetchCustomLabels(this.__environment, i, s, {
                  next: function (n) {
                    var t = n.notReturnedIDs,
                      r = n.typeByError;
                    return e.$AdsMgmtCampaignGroupDynamicStoreSource$p_5(
                      i,
                      t,
                      r,
                    );
                  },
                  error: function (n) {
                    return e.$AdsMgmtCampaignGroupDynamicStoreSource$p_6(i, n);
                  },
                }),
                c &&
                  r("amFetchPreloadedQuery")(
                    this.__environment,
                    I,
                    { ids: i },
                    {
                      fetchPolicy: s,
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
                        i,
                        v,
                        n,
                      );
                    },
                    error: function (n) {
                      i.length > 1 &&
                      e.$AdsMgmtCampaignGroupDynamicStoreSource$p_1 < P &&
                      r("justknobx")._("7590")
                        ? i.forEach(function (t) {
                            return e.$AdsMgmtCampaignGroupDynamicStoreSource$p_8(
                              t,
                            );
                          })
                        : e.$AdsMgmtCampaignGroupDynamicStoreSource$p_9(
                            i,
                            n,
                            v,
                          );
                    },
                  }),
                d &&
                  r("amFetchPreloadedQuery")(
                    this.__environment,
                    T,
                    { ids: i },
                    {
                      fetchPolicy: s,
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
                        i,
                        S,
                        n,
                      );
                    },
                    error: function (n) {
                      return e.$AdsMgmtCampaignGroupDynamicStoreSource$p_9(
                        i,
                        n,
                        S,
                      );
                    },
                  }));
            }
          }),
          (n.__getCached = function (t, n) {
            var e = this;
            (r("observeRuntimeType")(
              t,
              "AdsMgmtCampaignGroupDynamicStoreSource.__getCached.keys",
            ),
              r("observeRuntimeType")(
                n,
                "AdsMgmtCampaignGroupDynamicStoreSource.__getCached.fields",
              ));
            var o = this.$AdsMgmtCampaignGroupDynamicStoreSource$p_2(n),
              a = this.$AdsMgmtCampaignGroupDynamicStoreSource$p_3(n, v),
              l = this.$AdsMgmtCampaignGroupDynamicStoreSource$p_4(n),
              s = f(),
              u =
                o && s != null
                  ? t.map(function (t) {
                      return {
                        id: t,
                        value: s
                          .readCustomLabels(e.__environment, t)
                          .mapValue(function (e) {
                            return e == null
                              ? null
                              : { custom_labels: e.custom_labels };
                          }),
                      };
                    })
                  : [],
              c = a
                ? C
                  ? t.map(function (t) {
                      return {
                        id: t,
                        value: r("readClientFragment")(
                          e.__environment,
                          k,
                          x,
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
                : [],
              d = l
                ? t.map(function (t) {
                    return {
                      id: t,
                      value: r("readClientFragment")(
                        e.__environment,
                        T,
                        $,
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
              g = [],
              h = p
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
                      ? (g.push(e.key), null)
                      : e;
                })
                .filter(Boolean);
            return (
              _.length > 0 &&
                M(1, function () {
                  r("FBLogger")("relay_ads_manager", i.id).warn(
                    "empty result in loader for ids %s",
                    _.slice(0, 20).join(","),
                  );
                }),
              g.length > 0 &&
                M(1, function () {
                  r("FBLogger")("relay_ads_manager", i.id).warn(
                    "empty result value in loader for ids %s",
                    g.slice(0, 20).join(","),
                  );
                }),
              r("observeRuntimeType")(
                h,
                "AdsMgmtCampaignGroupDynamicStoreSource.__getCached.return",
              )
            );
          }),
          (n.__createLoadingRecordsInRelayStore = function (t) {
            r("observeRuntimeType")(
              t,
              "AdsMgmtCampaignGroupDynamicStoreSource.__createLoadingRecordsInRelayStore.ids",
            );
            var e = t.filter(function (e) {
              return r("isTruthy")(e) && e !== "null" && e !== "undefined";
            });
            e.length !== 0 && this.updateRecords(e, g, h);
          }),
          (n.__deleteRelayCacheRecords = function (t) {
            r("observeRuntimeType")(
              t,
              "AdsMgmtCampaignGroupDynamicStoreSource.__deleteRelayCacheRecords.ids",
            );
            var e = "delivery_status",
              n = "incremental_conversion_optimization_config",
              a = "custom_labels";
            o("RelayModern").commitLocalUpdate(
              this.__environment,
              function (r) {
                var i,
                  l = (i = r.getRoot().getLinkedRecords(g)) != null ? i : [];
                for (var s of t) {
                  var u = r.get(s);
                  if ((u == null ? void 0 : u.getType()) === h) {
                    var c = u == null ? void 0 : u.getLinkedRecord(e);
                    c != null && (u == null || u.setValue(void 0, e));
                    var d = u == null ? void 0 : u.getLinkedRecord(n);
                    d != null && (u == null || u.setValue(void 0, n));
                    var m =
                      u == null
                        ? void 0
                        : u.getLinkedRecords(
                            a,
                            o("AdsMgmtCustomLabelTableValueArgs")
                              .CUSTOM_LABEL_TABLE_VALUE_ARGS,
                          );
                    m != null &&
                      (u == null ||
                        u.setValue(
                          void 0,
                          a,
                          o("AdsMgmtCustomLabelTableValueArgs")
                            .CUSTOM_LABEL_TABLE_VALUE_ARGS,
                        ));
                  }
                }
                r.getRoot().setLinkedRecords(l, g);
              },
            );
          }),
          (n.__shouldThrowOnFieldError = function () {
            return r("observeRuntimeType")(
              C,
              "AdsMgmtCampaignGroupDynamicStoreSource.__shouldThrowOnFieldError.return",
            );
          }),
          (n.$AdsMgmtCampaignGroupDynamicStoreSource$p_2 = function (t) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsMgmtCampaignGroupDynamicStoreSource.#isCustomLabelsFields.fields",
              ),
              r("observeRuntimeType")(
                this.$AdsMgmtCampaignGroupDynamicStoreSource$p_3(t, b),
                "AdsMgmtCampaignGroupDynamicStoreSource.#isCustomLabelsFields.return",
              )
            );
          }),
          (n.$AdsMgmtCampaignGroupDynamicStoreSource$p_4 = function (t) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsMgmtCampaignGroupDynamicStoreSource.#isTier2Fields.fields",
              ),
              r("observeRuntimeType")(
                this.$AdsMgmtCampaignGroupDynamicStoreSource$p_3(t, S),
                "AdsMgmtCampaignGroupDynamicStoreSource.#isTier2Fields.return",
              )
            );
          }),
          (n.$AdsMgmtCampaignGroupDynamicStoreSource$p_3 = function (t, n) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsMgmtCampaignGroupDynamicStoreSource.#isTierFields.fields",
              ),
              r("observeRuntimeType")(
                n,
                "AdsMgmtCampaignGroupDynamicStoreSource.#isTierFields.tierFields",
              ),
              r("observeRuntimeType")(
                t.some(function (e) {
                  return n.includes(e);
                }),
                "AdsMgmtCampaignGroupDynamicStoreSource.#isTierFields.return",
              )
            );
          }),
          (n.$AdsMgmtCampaignGroupDynamicStoreSource$p_8 = function (t) {
            var e = this;
            (r("observeRuntimeType")(
              t,
              "AdsMgmtCampaignGroupDynamicStoreSource.#retryTier1V2Fields.id",
            ),
              r("amFetchPreloadedQuery")(
                this.__environment,
                I,
                { ids: [t] },
                {
                  fetchPolicy: "network-only",
                  networkCacheConfig: { metadata: { retryDelays: [] } },
                },
              ).subscribe({
                next: function (r) {
                  ((e.$AdsMgmtCampaignGroupDynamicStoreSource$p_1 = 0),
                    e.$AdsMgmtCampaignGroupDynamicStoreSource$p_7([t], v, r));
                },
                error: function (r) {
                  (e.$AdsMgmtCampaignGroupDynamicStoreSource$p_1++,
                    e.$AdsMgmtCampaignGroupDynamicStoreSource$p_9([t], r, v));
                },
              }));
          }),
          (n.$AdsMgmtCampaignGroupDynamicStoreSource$p_9 = function (t, n, o) {
            (r("observeRuntimeType")(
              t,
              "AdsMgmtCampaignGroupDynamicStoreSource.#handleErrors.idList",
            ),
              r("observeRuntimeType")(
                n,
                "AdsMgmtCampaignGroupDynamicStoreSource.#handleErrors.err",
              ),
              r("observeRuntimeType")(
                o,
                "AdsMgmtCampaignGroupDynamicStoreSource.#handleErrors.tierFields",
              ),
              r("FBLogger")("relay_ads_manager").warn(
                "Received error %s",
                n.message,
              ),
              this.handleFetchQueryError(t, o, n));
          }),
          (n.$AdsMgmtCampaignGroupDynamicStoreSource$p_7 = function (t, n, o) {
            (r("observeRuntimeType")(
              t,
              "AdsMgmtCampaignGroupDynamicStoreSource.#handleResponse.idList",
            ),
              r("observeRuntimeType")(
                n,
                "AdsMgmtCampaignGroupDynamicStoreSource.#handleResponse.tierFields",
              ),
              r("observeRuntimeType")(
                o,
                "AdsMgmtCampaignGroupDynamicStoreSource.#handleResponse.data",
              ),
              this.removeRefetchingKeys(t));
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
          (n.$AdsMgmtCampaignGroupDynamicStoreSource$p_12 = function (t, n) {
            (r("observeRuntimeType")(
              t,
              "AdsMgmtCampaignGroupDynamicStoreSource.#createErrorForWrongType.data",
            ),
              r("observeRuntimeType")(
                n,
                "AdsMgmtCampaignGroupDynamicStoreSource.#createErrorForWrongType.notReturnedIds",
              ));
            var e = t.nodes
              .map(function (e) {
                var t = o("RelayHooks").readInlineData(L, e);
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
              ? r("observeRuntimeType")(
                  null,
                  "AdsMgmtCampaignGroupDynamicStoreSource.#createErrorForWrongType.return",
                )
              : r("observeRuntimeType")(
                  r("err")(
                    "Correct Id/Type(s) missing from request, got Id/Type(s) %s",
                    e,
                  ),
                  "AdsMgmtCampaignGroupDynamicStoreSource.#createErrorForWrongType.return",
                );
          }),
          (n.$AdsMgmtCampaignGroupDynamicStoreSource$p_5 = function (t, n, o) {
            if (
              (r("observeRuntimeType")(
                t,
                "AdsMgmtCampaignGroupDynamicStoreSource.#handleCustomLabelsResponse.idList",
              ),
              r("observeRuntimeType")(
                n,
                "AdsMgmtCampaignGroupDynamicStoreSource.#handleCustomLabelsResponse.notReturnedIDs",
              ),
              r("observeRuntimeType")(
                o,
                "AdsMgmtCampaignGroupDynamicStoreSource.#handleCustomLabelsResponse.typeByError",
              ),
              this.removeRefetchingKeys(t),
              n.length !== 0)
            ) {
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
                this.handleFetchQueryError(n, b, e));
            }
          }),
          (n.$AdsMgmtCampaignGroupDynamicStoreSource$p_6 = function (t, n) {
            (r("observeRuntimeType")(
              t,
              "AdsMgmtCampaignGroupDynamicStoreSource.#handleCustomLabelsError.idList",
            ),
              r("observeRuntimeType")(
                n,
                "AdsMgmtCampaignGroupDynamicStoreSource.#handleCustomLabelsError.error",
              ),
              r("FBLogger")("relay_ads_manager").warn(
                "Received error %s",
                n.message,
              ),
              this.handleFetchQueryError(t, b, n));
          }),
          (n.$AdsMgmtCampaignGroupDynamicStoreSource$p_11 = function (t) {
            (r("observeRuntimeType")(
              t,
              "AdsMgmtCampaignGroupDynamicStoreSource.#removeInvalidRecordsFromRelayStore.idList",
            ),
              o("RelayModern").commitLocalUpdate(
                this.__environment,
                function (e) {
                  var n,
                    r = (n = e.getRoot().getLinkedRecords(g)) != null ? n : [],
                    o = function (t) {
                      r = r.filter(function (e) {
                        return (e == null ? void 0 : e.getDataID()) !== t;
                      });
                    };
                  for (var a of t) o(a);
                  e.getRoot().setLinkedRecords(r, g);
                },
              ));
          }),
          t
        );
      })(r("ReverseInteropStoreSourceBase"));
    function M(e, t) {
      (r("observeRuntimeType")(
        e,
        "AdsMgmtCampaignGroupDynamicStoreSource.sampleCall.percentage",
      ),
        r("observeRuntimeType")(
          t,
          "AdsMgmtCampaignGroupDynamicStoreSource.sampleCall.callback",
        ),
        y ? r("Random").random() < e / 100 && t() : t());
    }
    l.default = N;
  },
  98,
);
