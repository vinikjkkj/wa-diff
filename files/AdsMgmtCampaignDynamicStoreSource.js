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
    "FBLogger",
    "LoadObject",
    "Random",
    "RelayHooks",
    "RelayModern",
    "ReverseInteropStoreSourceBase",
    "amFetchPreloadedQuery",
    "cr:16585",
    "err",
    "gkx",
    "isEmptyObject",
    "isFalsey",
    "isTruthy",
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
      f = "loaded_campaigns",
      g = "AdCampaign",
      h = ["custom_labels"],
      y = [
        "delivery_status",
        "optimal_delivery_growth_opportunities",
        "guidance_lift_estimate",
        "repeat_reach_state",
      ],
      C = ["issues_info"],
      b = [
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
      v =
        e !== void 0
          ? e
          : (e = n(
              "AdsMgmtCampaignDynamicStoreSourceServerLoadedQuery.graphql",
            )),
      S =
        s !== void 0
          ? s
          : (s = n(
              "AdsMgmtCampaignDynamicStoreSourceTypeCheckFragment.graphql",
            )),
      R =
        u !== void 0
          ? u
          : (u = n(
              "AdsMgmtCampaignDynamicStoreSourceFieldErrorTier1ServerQuery.graphql",
            )),
      L = R,
      E =
        c !== void 0
          ? c
          : (c = n(
              "AdsMgmtCampaignDynamicStoreSourceTier2ServerQuery.graphql",
            )),
      k =
        d !== void 0
          ? d
          : (d = n(
              "AdsMgmtCampaignDynamicStoreSourceTier3ServerQuery.graphql",
            )),
      I =
        m !== void 0
          ? m
          : (m = n(
              "AdsMgmtCampaignDynamicStoreSourceFieldErrorTier1Fragment.graphql",
            )),
      T =
        p !== void 0
          ? p
          : (p = n("AdsMgmtCampaignDynamicStoreSourceTier2Fragment.graphql")),
      D =
        _ !== void 0
          ? _
          : (_ = n("AdsMgmtCampaignDynamicStoreSourceTier3Fragment.graphql")),
      x = (function (e) {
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
                n("cr:16585") != null &&
                this.$AdsMgmtCampaignDynamicStoreSource$p_1(t),
              r = this.$AdsMgmtCampaignDynamicStoreSource$p_2(t),
              o = this.$AdsMgmtCampaignDynamicStoreSource$p_3(t),
              a = this.$AdsMgmtCampaignDynamicStoreSource$p_4(t),
              i = e ? h : [],
              l = r ? y : [],
              s = o ? C : [],
              u = a ? b : [];
            return i.concat(l, s, u);
          }),
          (a.__getQuery = function () {
            return v;
          }),
          (a.__getVariables = function () {
            return {};
          }),
          (a.__fetchQuery = function (t, o, a) {
            var e = this;
            a === void 0 && (a = !1);
            var i = t.filter(function (e) {
              return r("isTruthy")(e) && e !== "null" && e !== "undefined";
            });
            if (i.length !== 0) {
              var l = t.every(function (t) {
                  return e.hasRefetchingKey(t);
                }),
                s = l ? "network-only" : "store-or-network";
              this.__createLoadingRecordsInRelayStore(i);
              var u = this.$AdsMgmtCampaignDynamicStoreSource$p_1(o),
                c = this.$AdsMgmtCampaignDynamicStoreSource$p_2(o),
                d = this.$AdsMgmtCampaignDynamicStoreSource$p_3(o),
                m = this.$AdsMgmtCampaignDynamicStoreSource$p_4(o);
              (u &&
                n("cr:16585") != null &&
                n("cr:16585").fetchCustomLabels(this.__environment, i, s, {
                  next: function (n) {
                    var t = n.notReturnedIDs,
                      r = n.typeByError;
                    return e.$AdsMgmtCampaignDynamicStoreSource$p_5(i, t, r);
                  },
                  error: function (n) {
                    return e.$AdsMgmtCampaignDynamicStoreSource$p_6(i, n);
                  },
                }),
                c &&
                  r("amFetchPreloadedQuery")(
                    this.__environment,
                    L,
                    { ids: i },
                    {
                      fetchPolicy: s,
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
                      return e.$AdsMgmtCampaignDynamicStoreSource$p_7(i, y, n);
                    },
                    error: function (n) {
                      return e.$AdsMgmtCampaignDynamicStoreSource$p_8(i, n, y);
                    },
                  }),
                d &&
                  r("amFetchPreloadedQuery")(
                    this.__environment,
                    E,
                    { ids: i },
                    {
                      fetchPolicy: s,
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
                      return e.$AdsMgmtCampaignDynamicStoreSource$p_7(i, C, n);
                    },
                    error: function (n) {
                      return e.$AdsMgmtCampaignDynamicStoreSource$p_8(i, n, C);
                    },
                  }),
                m &&
                  r("amFetchPreloadedQuery")(
                    this.__environment,
                    k,
                    { ids: i },
                    {
                      fetchPolicy: s,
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
                      return e.$AdsMgmtCampaignDynamicStoreSource$p_7(i, b, n);
                    },
                    error: function (n) {
                      return e.$AdsMgmtCampaignDynamicStoreSource$p_8(i, n, b);
                    },
                  }));
            }
          }),
          (a.__getCached = function (t, o) {
            var e = this,
              a = this.$AdsMgmtCampaignDynamicStoreSource$p_1(o),
              l = this.$AdsMgmtCampaignDynamicStoreSource$p_2(o),
              s = this.$AdsMgmtCampaignDynamicStoreSource$p_3(o),
              u = this.$AdsMgmtCampaignDynamicStoreSource$p_4(o),
              c =
                a && n("cr:16585") != null
                  ? t.map(function (t) {
                      return {
                        id: t,
                        value: n("cr:16585")
                          .readCustomLabels(e.__environment, t)
                          .mapValue(function (e) {
                            return e == null
                              ? null
                              : { custom_labels: e.custom_labels };
                          }),
                      };
                    })
                  : [],
              d = l
                ? t.map(function (t) {
                    return {
                      id: t,
                      value: r("readClientFragment")(
                        e.__environment,
                        R,
                        I,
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
              m = s
                ? t.map(function (t) {
                    return {
                      id: t,
                      value: r("readClientFragment")(
                        e.__environment,
                        E,
                        T,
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
              p = u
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
            var f = Array.from(_.entries()).map(function (t) {
                var n = t[0],
                  r = t[1],
                  o = r.customLabelsValue,
                  a = r.tier1Value,
                  i = r.tier2Value,
                  l = r.tier3Value,
                  s = e.$AdsMgmtCampaignDynamicStoreSource$p_9(n, o, a, i, l);
                return { key: n, value: s };
              }),
              g = [],
              h = [],
              y = f
                .map(function (e) {
                  var t,
                    n = e.value;
                  return n != null && n.isEmpty()
                    ? (g.push(e.key), null)
                    : n != null &&
                        n.isDone() &&
                        r("isEmptyObject")(
                          (t = n == null ? void 0 : n.getValue()) != null
                            ? t
                            : {},
                        )
                      ? (h.push(e.key), null)
                      : e;
                })
                .filter(Boolean);
            return (
              g.length > 0 &&
                $(1, function () {
                  r("FBLogger")("relay_ads_manager", i.id).warn(
                    "empty result in loader for ids %s",
                    g.slice(0, 20).join(","),
                  );
                }),
              h.length > 0 &&
                $(1, function () {
                  r("FBLogger")("relay_ads_manager", i.id).warn(
                    "empty result value in loader for ids %s",
                    h.slice(0, 20).join(","),
                  );
                }),
              y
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
              n = "issues_info",
              r = "effective_status",
              a = "custom_labels";
            o("RelayModern").commitLocalUpdate(
              this.__environment,
              function (i) {
                var l,
                  s = (l = i.getRoot().getLinkedRecords(f)) != null ? l : [];
                for (var u of t) {
                  var c = i.get(u);
                  if ((c == null ? void 0 : c.getType()) === g) {
                    var d = c == null ? void 0 : c.getLinkedRecord(e);
                    d != null && (c == null || c.setValue(void 0, e));
                    var m = c == null ? void 0 : c.getLinkedRecords(n);
                    m != null && (c == null || c.setValue(void 0, n));
                    var p = c == null ? void 0 : c.getValue(r);
                    p != null && (c == null || c.setValue(void 0, r));
                    var _ =
                      c == null
                        ? void 0
                        : c.getLinkedRecords(
                            a,
                            o("AdsMgmtCustomLabelTableValueArgs")
                              .CUSTOM_LABEL_TABLE_VALUE_ARGS,
                          );
                    _ != null &&
                      (c == null ||
                        c.setValue(
                          void 0,
                          a,
                          o("AdsMgmtCustomLabelTableValueArgs")
                            .CUSTOM_LABEL_TABLE_VALUE_ARGS,
                        ));
                  }
                }
                i.getRoot().setLinkedRecords(s, f);
              },
            );
          }),
          (a.__shouldThrowOnFieldError = function () {
            return !0;
          }),
          (a.$AdsMgmtCampaignDynamicStoreSource$p_1 = function (t) {
            return t.some(function (e) {
              return h.includes(e);
            });
          }),
          (a.$AdsMgmtCampaignDynamicStoreSource$p_2 = function (t) {
            return t.some(function (e) {
              return y.includes(e);
            });
          }),
          (a.$AdsMgmtCampaignDynamicStoreSource$p_3 = function (t) {
            return t.some(function (e) {
              return C.includes(e);
            });
          }),
          (a.$AdsMgmtCampaignDynamicStoreSource$p_4 = function (t) {
            return t.some(function (e) {
              return b.includes(e);
            });
          }),
          (a.$AdsMgmtCampaignDynamicStoreSource$p_8 = function (t, n, o) {
            (r("FBLogger")("relay_ads_manager").warn(
              "Received error %s",
              n.message,
            ),
              this.handleFetchQueryError(t, o, n));
          }),
          (a.$AdsMgmtCampaignDynamicStoreSource$p_7 = function (t, n, o) {
            this.removeRefetchingKeys(t);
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
          (a.$AdsMgmtCampaignDynamicStoreSource$p_11 = function (t, n) {
            var e = t.nodes
              .map(function (e) {
                var t = o("RelayHooks").readInlineData(S, e);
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
          (a.$AdsMgmtCampaignDynamicStoreSource$p_5 = function (t, n, o) {
            if ((this.removeRefetchingKeys(t), n.length !== 0)) {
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
                this.handleFetchQueryError(n, h, e));
            }
          }),
          (a.$AdsMgmtCampaignDynamicStoreSource$p_6 = function (t, n) {
            (r("FBLogger")("relay_ads_manager").warn(
              "Received error %s",
              n.message,
            ),
              this.handleFetchQueryError(t, h, n));
          }),
          (a.$AdsMgmtCampaignDynamicStoreSource$p_10 = function (t) {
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
    function $(e, t) {
      r("gkx")("10244") ? r("Random").random() < e / 100 && t() : t();
    }
    l.default = x;
  },
  98,
);
