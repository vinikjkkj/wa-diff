__d(
  "AdsMgmtCampaignDynamicStoreSource",
  [
    "AdsManagerDynamicCampaignQueryPreloadingConfig",
    "AdsMgmtCampaignDynamicStoreSourceFieldErrorTier1Fragment.graphql",
    "AdsMgmtCampaignDynamicStoreSourceFieldErrorTier1ServerQuery.graphql",
    "AdsMgmtCampaignDynamicStoreSourceServerLoadedQuery.graphql",
    "AdsMgmtCampaignDynamicStoreSourceTier2Fragment.graphql",
    "AdsMgmtCampaignDynamicStoreSourceTier2ServerQuery.graphql",
    "AdsMgmtCampaignDynamicStoreSourceTier3Fragment.graphql",
    "AdsMgmtCampaignDynamicStoreSourceTier3ServerQuery.graphql",
    "AdsMgmtCampaignDynamicStoreSourceTypeCheckFragment.graphql",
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
        : e.AdsMgmtCampaignDynamicStoreSourceCustomLabels;
    }
    var g = "loaded_campaigns",
      h = "AdCampaign",
      y = ["custom_labels"],
      C = [
        "delivery_status",
        "optimal_delivery_growth_opportunities",
        "guidance_lift_estimate",
        "repeat_reach_state",
      ],
      b = ["issues_info"],
      v = [
        "anomaly_insights",
        "audience_reach_insights",
        "cpr_benchmark",
        "creative_diversity_score",
        "creative_diversity_label",
        "creative_fatigue_prediction_ple",
        "pps_peer_benchmarks",
        "delivery_info",
        "effective_status",
        "is_bid_constraiend",
        "is_cost_constrained",
        "is_suboptimal_cbo_calibration",
        "learning_stage_info",
        "low_creative_reach",
        "paced_bid_info",
      ],
      S =
        e !== void 0
          ? e
          : (e = n(
              "AdsMgmtCampaignDynamicStoreSourceServerLoadedQuery.graphql",
            )),
      R =
        s !== void 0
          ? s
          : (s = n(
              "AdsMgmtCampaignDynamicStoreSourceTypeCheckFragment.graphql",
            )),
      L =
        u !== void 0
          ? u
          : (u = n(
              "AdsMgmtCampaignDynamicStoreSourceFieldErrorTier1ServerQuery.graphql",
            )),
      E = L,
      k =
        c !== void 0
          ? c
          : (c = n(
              "AdsMgmtCampaignDynamicStoreSourceTier2ServerQuery.graphql",
            )),
      I =
        d !== void 0
          ? d
          : (d = n(
              "AdsMgmtCampaignDynamicStoreSourceTier3ServerQuery.graphql",
            )),
      T =
        m !== void 0
          ? m
          : (m = n(
              "AdsMgmtCampaignDynamicStoreSourceFieldErrorTier1Fragment.graphql",
            )),
      D =
        p !== void 0
          ? p
          : (p = n("AdsMgmtCampaignDynamicStoreSourceTier2Fragment.graphql")),
      x =
        _ !== void 0
          ? _
          : (_ = n("AdsMgmtCampaignDynamicStoreSourceTier3Fragment.graphql")),
      $ = (function (e) {
        function t() {
          for (var t, n = arguments.length, o = new Array(n), a = 0; a < n; a++)
            o[a] = arguments[a];
          return (
            (t = e.call.apply(e, [this].concat(o)) || this),
            (t.$AdsMgmtCampaignDynamicStoreSource$p_9 = r(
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
                  "AdsMgmtCampaignDynamicStoreSource.#mergeTierReadValues.tierValues",
                ),
                t.every(r("isFalsey")))
              )
                return r("observeRuntimeType")(
                  null,
                  "AdsMgmtCampaignDynamicStoreSource.#mergeTierReadValues.return",
                );
              if (
                t.some(function (e) {
                  return e == null ? void 0 : e.isLoading();
                })
              )
                return r("observeRuntimeType")(
                  r("LoadObject").loading({ creatorModuleID: i.id }),
                  "AdsMgmtCampaignDynamicStoreSource.#mergeTierReadValues.return",
                );
              var o =
                  t == null
                    ? void 0
                    : t.map(function (e) {
                        return e == null ? void 0 : e.getValue();
                      }),
                a = o.reduce(function (e, t) {
                  return babelHelpers.extends({}, e, t);
                }, {});
              return r("observeRuntimeType")(
                r("LoadObject").withValue(a, { creatorModuleID: i.id }),
                "AdsMgmtCampaignDynamicStoreSource.#mergeTierReadValues.return",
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
              "AdsMgmtCampaignDynamicStoreSource.getTierFields.fields",
            );
            var e =
                f() != null && this.$AdsMgmtCampaignDynamicStoreSource$p_1(t),
              n = this.$AdsMgmtCampaignDynamicStoreSource$p_2(t),
              o = this.$AdsMgmtCampaignDynamicStoreSource$p_3(t),
              a = this.$AdsMgmtCampaignDynamicStoreSource$p_4(t),
              i = e ? y : [],
              l = n ? C : [],
              s = o ? b : [],
              u = a ? v : [];
            return r("observeRuntimeType")(
              i.concat(l, s, u),
              "AdsMgmtCampaignDynamicStoreSource.getTierFields.return",
            );
          }),
          (n.__getQuery = function () {
            return r("observeRuntimeType")(
              S,
              "AdsMgmtCampaignDynamicStoreSource.__getQuery.return",
            );
          }),
          (n.__getVariables = function () {
            return {};
          }),
          (n.__fetchQuery = function (t, n, o) {
            var e = this;
            (o === void 0 && (o = !1),
              r("observeRuntimeType")(
                t,
                "AdsMgmtCampaignDynamicStoreSource.__fetchQuery.keys",
              ),
              r("observeRuntimeType")(
                n,
                "AdsMgmtCampaignDynamicStoreSource.__fetchQuery.fields",
              ));
            var a = t.filter(function (e) {
              return r("isTruthy")(e) && e !== "null" && e !== "undefined";
            });
            if (a.length !== 0) {
              var i = t.every(function (t) {
                  return e.hasRefetchingKey(t);
                }),
                l = i ? "network-only" : "store-or-network";
              this.__createLoadingRecordsInRelayStore(a);
              var s = this.$AdsMgmtCampaignDynamicStoreSource$p_1(n),
                u = this.$AdsMgmtCampaignDynamicStoreSource$p_2(n),
                c = this.$AdsMgmtCampaignDynamicStoreSource$p_3(n),
                d = this.$AdsMgmtCampaignDynamicStoreSource$p_4(n),
                m = f();
              (s &&
                m != null &&
                m.fetchCustomLabels(this.__environment, a, l, {
                  next: function (n) {
                    var t = n.notReturnedIDs,
                      r = n.typeByError;
                    return e.$AdsMgmtCampaignDynamicStoreSource$p_5(a, t, r);
                  },
                  error: function (n) {
                    return e.$AdsMgmtCampaignDynamicStoreSource$p_6(a, n);
                  },
                }),
                u &&
                  r("amFetchPreloadedQuery")(
                    this.__environment,
                    E,
                    { ids: a },
                    {
                      fetchPolicy: l,
                      networkCacheConfig: {
                        metadata: {
                          preloadingConfig: r(
                            "AdsManagerDynamicCampaignQueryPreloadingConfig",
                          ),
                        },
                      },
                    },
                  ).subscribe({
                    next: function (n) {
                      return e.$AdsMgmtCampaignDynamicStoreSource$p_7(a, C, n);
                    },
                    error: function (n) {
                      return e.$AdsMgmtCampaignDynamicStoreSource$p_8(a, n, C);
                    },
                  }),
                c &&
                  r("amFetchPreloadedQuery")(
                    this.__environment,
                    k,
                    { ids: a },
                    {
                      fetchPolicy: l,
                      networkCacheConfig: {
                        metadata: {
                          preloadingConfig: r(
                            "AdsManagerDynamicCampaignQueryPreloadingConfig",
                          ),
                        },
                      },
                    },
                  ).subscribe({
                    next: function (n) {
                      return e.$AdsMgmtCampaignDynamicStoreSource$p_7(a, b, n);
                    },
                    error: function (n) {
                      return e.$AdsMgmtCampaignDynamicStoreSource$p_8(a, n, b);
                    },
                  }),
                d &&
                  r("amFetchPreloadedQuery")(
                    this.__environment,
                    I,
                    { ids: a },
                    {
                      fetchPolicy: l,
                      networkCacheConfig: {
                        metadata: {
                          preloadingConfig: r(
                            "AdsManagerDynamicCampaignQueryPreloadingConfig",
                          ),
                        },
                      },
                    },
                  ).subscribe({
                    next: function (n) {
                      return e.$AdsMgmtCampaignDynamicStoreSource$p_7(a, v, n);
                    },
                    error: function (n) {
                      return e.$AdsMgmtCampaignDynamicStoreSource$p_8(a, n, v);
                    },
                  }));
            }
          }),
          (n.__getCached = function (t, n) {
            var e = this;
            (r("observeRuntimeType")(
              t,
              "AdsMgmtCampaignDynamicStoreSource.__getCached.keys",
            ),
              r("observeRuntimeType")(
                n,
                "AdsMgmtCampaignDynamicStoreSource.__getCached.fields",
              ));
            var o = this.$AdsMgmtCampaignDynamicStoreSource$p_1(n),
              a = this.$AdsMgmtCampaignDynamicStoreSource$p_2(n),
              l = this.$AdsMgmtCampaignDynamicStoreSource$p_3(n),
              s = this.$AdsMgmtCampaignDynamicStoreSource$p_4(n),
              u = f(),
              c =
                o && u != null
                  ? t.map(function (t) {
                      return {
                        id: t,
                        value: u
                          .readCustomLabels(e.__environment, t)
                          .mapValue(function (e) {
                            return e == null
                              ? null
                              : { custom_labels: e.custom_labels };
                          }),
                      };
                    })
                  : [],
              d = a
                ? t.map(function (t) {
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
                            : e.dynamic_campaign_field_error_spec_tier1;
                        },
                      ),
                    };
                  })
                : [],
              m = l
                ? t.map(function (t) {
                    return {
                      id: t,
                      value: r("readClientFragment")(
                        e.__environment,
                        k,
                        D,
                        { ids: [t] },
                        {},
                        t,
                        function (e) {
                          return e == null
                            ? void 0
                            : e.dynamic_campaign_spec_tier2;
                        },
                      ),
                    };
                  })
                : [],
              p = s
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
                            : e.dynamic_campaign_spec_tier3;
                        },
                      ),
                    };
                  })
                : [],
              _ = new Map();
            (c.forEach(function (e) {
              var t = e.id,
                n = e.value;
              _.set(t, { customLabelsValue: n });
            }),
              d.forEach(function (e) {
                var t = e.id,
                  n = e.value,
                  r = _.get(t);
                _.set(t, babelHelpers.extends({}, r, { tier1Value: n }));
              }),
              m.forEach(function (e) {
                var t = e.id,
                  n = e.value,
                  r = _.get(t);
                _.set(t, babelHelpers.extends({}, r, { tier2Value: n }));
              }),
              p.forEach(function (e) {
                var t = e.id,
                  n = e.value,
                  r = _.get(t);
                _.set(t, babelHelpers.extends({}, r, { tier3Value: n }));
              }));
            var g = Array.from(_.entries()).map(function (t) {
                var n = t[0],
                  r = t[1],
                  o = r.customLabelsValue,
                  a = r.tier1Value,
                  i = r.tier2Value,
                  l = r.tier3Value,
                  s = e.$AdsMgmtCampaignDynamicStoreSource$p_9(n, o, a, i, l);
                return { key: n, value: s };
              }),
              h = [],
              y = [],
              C = g
                .map(function (e) {
                  var t,
                    n = e.value;
                  return n != null && n.isEmpty()
                    ? (h.push(e.key), null)
                    : n != null &&
                        n.isDone() &&
                        r("isEmptyObject")(
                          (t = n == null ? void 0 : n.getValue()) != null
                            ? t
                            : {},
                        )
                      ? (y.push(e.key), null)
                      : e;
                })
                .filter(Boolean);
            return (
              h.length > 0 &&
                P(1, function () {
                  r("FBLogger")("relay_ads_manager", i.id).warn(
                    "empty result in loader for ids %s",
                    h.slice(0, 20).join(","),
                  );
                }),
              y.length > 0 &&
                P(1, function () {
                  r("FBLogger")("relay_ads_manager", i.id).warn(
                    "empty result value in loader for ids %s",
                    y.slice(0, 20).join(","),
                  );
                }),
              r("observeRuntimeType")(
                C,
                "AdsMgmtCampaignDynamicStoreSource.__getCached.return",
              )
            );
          }),
          (n.__createLoadingRecordsInRelayStore = function (t) {
            r("observeRuntimeType")(
              t,
              "AdsMgmtCampaignDynamicStoreSource.__createLoadingRecordsInRelayStore.ids",
            );
            var e = t.filter(function (e) {
              return r("isTruthy")(e) && e !== "null" && e !== "undefined";
            });
            e.length !== 0 && this.updateRecords(e, g, h);
          }),
          (n.__deleteRelayCacheRecords = function (t) {
            r("observeRuntimeType")(
              t,
              "AdsMgmtCampaignDynamicStoreSource.__deleteRelayCacheRecords.ids",
            );
            var e = "delivery_status",
              n = "issues_info",
              a = "effective_status",
              i = "custom_labels";
            o("RelayModern").commitLocalUpdate(
              this.__environment,
              function (r) {
                var l,
                  s = (l = r.getRoot().getLinkedRecords(g)) != null ? l : [];
                for (var u of t) {
                  var c = r.get(u);
                  if ((c == null ? void 0 : c.getType()) === h) {
                    var d = c == null ? void 0 : c.getLinkedRecord(e);
                    d != null && (c == null || c.setValue(void 0, e));
                    var m = c == null ? void 0 : c.getLinkedRecords(n);
                    m != null && (c == null || c.setValue(void 0, n));
                    var p = c == null ? void 0 : c.getValue(a);
                    p != null && (c == null || c.setValue(void 0, a));
                    var _ =
                      c == null
                        ? void 0
                        : c.getLinkedRecords(
                            i,
                            o("AdsMgmtCustomLabelTableValueArgs")
                              .CUSTOM_LABEL_TABLE_VALUE_ARGS,
                          );
                    _ != null &&
                      (c == null ||
                        c.setValue(
                          void 0,
                          i,
                          o("AdsMgmtCustomLabelTableValueArgs")
                            .CUSTOM_LABEL_TABLE_VALUE_ARGS,
                        ));
                  }
                }
                r.getRoot().setLinkedRecords(s, g);
              },
            );
          }),
          (n.__shouldThrowOnFieldError = function () {
            return !0;
          }),
          (n.$AdsMgmtCampaignDynamicStoreSource$p_1 = function (t) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsMgmtCampaignDynamicStoreSource.#isCustomLabelsFields.fields",
              ),
              r("observeRuntimeType")(
                t.some(function (e) {
                  return y.includes(e);
                }),
                "AdsMgmtCampaignDynamicStoreSource.#isCustomLabelsFields.return",
              )
            );
          }),
          (n.$AdsMgmtCampaignDynamicStoreSource$p_2 = function (t) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsMgmtCampaignDynamicStoreSource.#isTier1Fields.fields",
              ),
              r("observeRuntimeType")(
                t.some(function (e) {
                  return C.includes(e);
                }),
                "AdsMgmtCampaignDynamicStoreSource.#isTier1Fields.return",
              )
            );
          }),
          (n.$AdsMgmtCampaignDynamicStoreSource$p_3 = function (t) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsMgmtCampaignDynamicStoreSource.#isTier2Fields.fields",
              ),
              r("observeRuntimeType")(
                t.some(function (e) {
                  return b.includes(e);
                }),
                "AdsMgmtCampaignDynamicStoreSource.#isTier2Fields.return",
              )
            );
          }),
          (n.$AdsMgmtCampaignDynamicStoreSource$p_4 = function (t) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsMgmtCampaignDynamicStoreSource.#isTier3Fields.fields",
              ),
              r("observeRuntimeType")(
                t.some(function (e) {
                  return v.includes(e);
                }),
                "AdsMgmtCampaignDynamicStoreSource.#isTier3Fields.return",
              )
            );
          }),
          (n.$AdsMgmtCampaignDynamicStoreSource$p_8 = function (t, n, o) {
            (r("observeRuntimeType")(
              t,
              "AdsMgmtCampaignDynamicStoreSource.#handleErrors.idList",
            ),
              r("observeRuntimeType")(
                n,
                "AdsMgmtCampaignDynamicStoreSource.#handleErrors.err",
              ),
              r("observeRuntimeType")(
                o,
                "AdsMgmtCampaignDynamicStoreSource.#handleErrors.tierFields",
              ),
              r("FBLogger")("relay_ads_manager").warn(
                "Received error %s",
                n.message,
              ),
              this.handleFetchQueryError(t, o, n));
          }),
          (n.$AdsMgmtCampaignDynamicStoreSource$p_7 = function (t, n, o) {
            (r("observeRuntimeType")(
              t,
              "AdsMgmtCampaignDynamicStoreSource.#handleResponse.idList",
            ),
              r("observeRuntimeType")(
                n,
                "AdsMgmtCampaignDynamicStoreSource.#handleResponse.tierFields",
              ),
              r("observeRuntimeType")(
                o,
                "AdsMgmtCampaignDynamicStoreSource.#handleResponse.data",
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
              (this.$AdsMgmtCampaignDynamicStoreSource$p_10(a),
              r("gkx")("8695"))
            ) {
              var i = this.$AdsMgmtCampaignDynamicStoreSource$p_11(o, a);
              i != null && this.$AdsMgmtCampaignDynamicStoreSource$p_8(a, i, n);
            }
          }),
          (n.$AdsMgmtCampaignDynamicStoreSource$p_11 = function (t, n) {
            (r("observeRuntimeType")(
              t,
              "AdsMgmtCampaignDynamicStoreSource.#createErrorForWrongType.data",
            ),
              r("observeRuntimeType")(
                n,
                "AdsMgmtCampaignDynamicStoreSource.#createErrorForWrongType.notReturnedIds",
              ));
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
              ? r("observeRuntimeType")(
                  null,
                  "AdsMgmtCampaignDynamicStoreSource.#createErrorForWrongType.return",
                )
              : r("observeRuntimeType")(
                  r("err")(
                    "Correct Id/Type(s) missing from request, got Id/Type(s) %s",
                    e,
                  ),
                  "AdsMgmtCampaignDynamicStoreSource.#createErrorForWrongType.return",
                );
          }),
          (n.$AdsMgmtCampaignDynamicStoreSource$p_5 = function (t, n, o) {
            if (
              (r("observeRuntimeType")(
                t,
                "AdsMgmtCampaignDynamicStoreSource.#handleCustomLabelsResponse.idList",
              ),
              r("observeRuntimeType")(
                n,
                "AdsMgmtCampaignDynamicStoreSource.#handleCustomLabelsResponse.notReturnedIDs",
              ),
              r("observeRuntimeType")(
                o,
                "AdsMgmtCampaignDynamicStoreSource.#handleCustomLabelsResponse.typeByError",
              ),
              this.removeRefetchingKeys(t),
              n.length !== 0)
            ) {
              this.$AdsMgmtCampaignDynamicStoreSource$p_10(n);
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
                this.handleFetchQueryError(n, y, e));
            }
          }),
          (n.$AdsMgmtCampaignDynamicStoreSource$p_6 = function (t, n) {
            (r("observeRuntimeType")(
              t,
              "AdsMgmtCampaignDynamicStoreSource.#handleCustomLabelsError.idList",
            ),
              r("observeRuntimeType")(
                n,
                "AdsMgmtCampaignDynamicStoreSource.#handleCustomLabelsError.error",
              ),
              r("FBLogger")("relay_ads_manager").warn(
                "Received error %s",
                n.message,
              ),
              this.handleFetchQueryError(t, y, n));
          }),
          (n.$AdsMgmtCampaignDynamicStoreSource$p_10 = function (t) {
            (r("observeRuntimeType")(
              t,
              "AdsMgmtCampaignDynamicStoreSource.#removeInvalidRecordsFromRelayStore.idList",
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
    function P(e, t) {
      (r("observeRuntimeType")(
        e,
        "AdsMgmtCampaignDynamicStoreSource.sampleCall.percentage",
      ),
        r("observeRuntimeType")(
          t,
          "AdsMgmtCampaignDynamicStoreSource.sampleCall.callback",
        ),
        r("gkx")("10244") ? r("Random").random() < e / 100 && t() : t());
    }
    l.default = $;
  },
  98,
);
