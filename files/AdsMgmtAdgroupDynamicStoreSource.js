__d(
  "AdsMgmtAdgroupDynamicStoreSource",
  [
    "AdsManagerDynamicAdgroupQueryPreloadingConfig",
    "AdsMgmtAdgroupDynamicStoreSourceFieldErrorTier1Fragment.graphql",
    "AdsMgmtAdgroupDynamicStoreSourceFieldErrorTier1ServerQuery.graphql",
    "AdsMgmtAdgroupDynamicStoreSourceServerLoadedQuery.graphql",
    "AdsMgmtAdgroupDynamicStoreSourceTier1ServerQuery.graphql",
    "AdsMgmtAdgroupDynamicStoreSourceTier2Fragment.graphql",
    "AdsMgmtAdgroupDynamicStoreSourceTier2ServerQuery.graphql",
    "AdsMgmtAdgroupDynamicStoreSourceTier3V2Fragment.graphql",
    "AdsMgmtAdgroupDynamicStoreSourceTier3V2ServerQuery.graphql",
    "AdsMgmtAdgroupDynamicStoreSourceTier4Fragment.graphql",
    "AdsMgmtAdgroupDynamicStoreSourceTier4ServerQuery.graphql",
    "AdsMgmtAdgroupDynamicStoreSourceTypeCheckFragment.graphql",
    "FBLogger",
    "InsecureRandom",
    "LoadObject",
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
    var e,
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
      y = "loaded_adgroups",
      C = "Adgroup",
      b = r("gkx")("13150"),
      v = ["delivery_status"],
      S = ["issues_info"],
      R = ["preview_link"],
      L = [
        "branded_content_post_publish_errors",
        "campaign_id",
        "delivery_info",
        "effective_status",
        "name",
        "optimal_delivery_growth_opportunities",
        "recommendations",
      ],
      E = {
        metadata: {
          preloadingConfig: r("AdsManagerDynamicAdgroupQueryPreloadingConfig"),
        },
      },
      k =
        e !== void 0
          ? e
          : (e = n(
              "AdsMgmtAdgroupDynamicStoreSourceServerLoadedQuery.graphql",
            )),
      I =
        s !== void 0
          ? s
          : (s = n(
              "AdsMgmtAdgroupDynamicStoreSourceTypeCheckFragment.graphql",
            ));
    u !== void 0 ||
      (u = n("AdsMgmtAdgroupDynamicStoreSourceTier1ServerQuery.graphql"));
    var T =
        c !== void 0
          ? c
          : (c = n(
              "AdsMgmtAdgroupDynamicStoreSourceFieldErrorTier1ServerQuery.graphql",
            )),
      D = T,
      x =
        d !== void 0
          ? d
          : (d = n("AdsMgmtAdgroupDynamicStoreSourceTier2ServerQuery.graphql")),
      $ =
        m !== void 0
          ? m
          : (m = n(
              "AdsMgmtAdgroupDynamicStoreSourceTier3V2ServerQuery.graphql",
            )),
      P =
        p !== void 0
          ? p
          : (p = n("AdsMgmtAdgroupDynamicStoreSourceTier4ServerQuery.graphql")),
      N =
        _ !== void 0
          ? _
          : (_ = n(
              "AdsMgmtAdgroupDynamicStoreSourceFieldErrorTier1Fragment.graphql",
            )),
      M =
        f !== void 0
          ? f
          : (f = n("AdsMgmtAdgroupDynamicStoreSourceTier2Fragment.graphql")),
      w =
        g !== void 0
          ? g
          : (g = n("AdsMgmtAdgroupDynamicStoreSourceTier3V2Fragment.graphql")),
      A =
        h !== void 0
          ? h
          : (h = n("AdsMgmtAdgroupDynamicStoreSourceTier4Fragment.graphql")),
      F = (function (e) {
        function t() {
          for (var t, n = arguments.length, o = new Array(n), a = 0; a < n; a++)
            o[a] = arguments[a];
          return (
            (t = e.call.apply(e, [this].concat(o)) || this),
            (t.$AdsMgmtAdgroupDynamicStoreSource$p_7 = r(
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
                  "AdsMgmtAdgroupDynamicStoreSource.#mergeTierReadValues.tierValues",
                ),
                t.every(r("isFalsey")))
              )
                return r("observeRuntimeType")(
                  null,
                  "AdsMgmtAdgroupDynamicStoreSource.#mergeTierReadValues.return",
                );
              if (
                t.some(function (e) {
                  return e == null ? void 0 : e.isLoading();
                })
              )
                return r("observeRuntimeType")(
                  r("LoadObject").loading({ creatorModuleID: i.id }),
                  "AdsMgmtAdgroupDynamicStoreSource.#mergeTierReadValues.return",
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
                "AdsMgmtAdgroupDynamicStoreSource.#mergeTierReadValues.return",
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
              "AdsMgmtAdgroupDynamicStoreSource.getTierFields.fields",
            );
            var e = this.$AdsMgmtAdgroupDynamicStoreSource$p_1(t),
              n = this.$AdsMgmtAdgroupDynamicStoreSource$p_2(t),
              o = this.$AdsMgmtAdgroupDynamicStoreSource$p_3(t),
              a = this.$AdsMgmtAdgroupDynamicStoreSource$p_4(t),
              i = e ? v : [],
              l = n ? S : [],
              s = o ? R : [],
              u = a ? L : [];
            return r("observeRuntimeType")(
              i.concat(l, s, u),
              "AdsMgmtAdgroupDynamicStoreSource.getTierFields.return",
            );
          }),
          (n.__getQuery = function () {
            return r("observeRuntimeType")(
              k,
              "AdsMgmtAdgroupDynamicStoreSource.__getQuery.return",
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
                "AdsMgmtAdgroupDynamicStoreSource.__fetchQuery.keys",
              ),
              r("observeRuntimeType")(
                n,
                "AdsMgmtAdgroupDynamicStoreSource.__fetchQuery.fields",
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
              var s = this.$AdsMgmtAdgroupDynamicStoreSource$p_1(n),
                u = this.$AdsMgmtAdgroupDynamicStoreSource$p_2(n),
                c = this.$AdsMgmtAdgroupDynamicStoreSource$p_3(n),
                d = this.$AdsMgmtAdgroupDynamicStoreSource$p_4(n);
              (s &&
                r("amFetchPreloadedQuery")(
                  this.__environment,
                  D,
                  { ids: a },
                  { fetchPolicy: l, networkCacheConfig: E },
                ).subscribe({
                  next: function (n) {
                    return e.$AdsMgmtAdgroupDynamicStoreSource$p_5(a, v, n);
                  },
                  error: function (n) {
                    return e.$AdsMgmtAdgroupDynamicStoreSource$p_6(a, n, v);
                  },
                }),
                u &&
                  r("amFetchPreloadedQuery")(
                    this.__environment,
                    x,
                    { ids: a },
                    { fetchPolicy: l, networkCacheConfig: E },
                  ).subscribe({
                    next: function (n) {
                      return e.$AdsMgmtAdgroupDynamicStoreSource$p_5(a, S, n);
                    },
                    error: function (n) {
                      return e.$AdsMgmtAdgroupDynamicStoreSource$p_6(a, n, S);
                    },
                  }),
                c &&
                  r("amFetchPreloadedQuery")(
                    this.__environment,
                    $,
                    { ids: a },
                    { fetchPolicy: l, networkCacheConfig: E },
                  ).subscribe({
                    next: function (n) {
                      return e.$AdsMgmtAdgroupDynamicStoreSource$p_5(a, R, n);
                    },
                    error: function (n) {
                      return e.$AdsMgmtAdgroupDynamicStoreSource$p_6(a, n, R);
                    },
                  }),
                d &&
                  r("amFetchPreloadedQuery")(
                    this.__environment,
                    P,
                    { ids: a },
                    { fetchPolicy: l, networkCacheConfig: E },
                  ).subscribe({
                    next: function (n) {
                      return e.$AdsMgmtAdgroupDynamicStoreSource$p_5(a, L, n);
                    },
                    error: function (n) {
                      return e.$AdsMgmtAdgroupDynamicStoreSource$p_6(a, n, L);
                    },
                  }));
            }
          }),
          (n.__shouldThrowOnFieldError = function () {
            return !0;
          }),
          (n.__getCached = function (t, n) {
            var e = this;
            (r("observeRuntimeType")(
              t,
              "AdsMgmtAdgroupDynamicStoreSource.__getCached.keys",
            ),
              r("observeRuntimeType")(
                n,
                "AdsMgmtAdgroupDynamicStoreSource.__getCached.fields",
              ));
            var o = this.$AdsMgmtAdgroupDynamicStoreSource$p_1(n),
              a = this.$AdsMgmtAdgroupDynamicStoreSource$p_2(n),
              l = this.$AdsMgmtAdgroupDynamicStoreSource$p_3(n),
              s = this.$AdsMgmtAdgroupDynamicStoreSource$p_4(n),
              u = o
                ? t.map(function (t) {
                    return {
                      id: t,
                      value: r("readClientFragment")(
                        e.__environment,
                        T,
                        N,
                        { ids: [t] },
                        {},
                        t,
                        function (e) {
                          return e == null
                            ? void 0
                            : e.dynamic_ad_object_field_error_spec_tier1;
                        },
                      ),
                    };
                  })
                : [],
              c = a
                ? t.map(function (t) {
                    return {
                      id: t,
                      value: r("readClientFragment")(
                        e.__environment,
                        x,
                        M,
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
              d = l
                ? t.map(function (t) {
                    return {
                      id: t,
                      value: r("readClientFragment")(
                        e.__environment,
                        $,
                        w,
                        { ids: [t] },
                        {},
                        t,
                        function (e) {
                          return e == null
                            ? void 0
                            : e.dynamic_ad_object_spec_tier3_v2;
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
                        P,
                        A,
                        { ids: [t] },
                        {},
                        t,
                        function (e) {
                          return e == null
                            ? void 0
                            : e.dynamic_ad_object_spec_tier4;
                        },
                      ),
                    };
                  })
                : [],
              p = new Map();
            (u.forEach(function (e) {
              var t = e.id,
                n = e.value;
              p.set(t, { tier1Value: n });
            }),
              c.forEach(function (e) {
                var t = e.id,
                  n = e.value,
                  r = p.get(t);
                p.set(t, babelHelpers.extends({}, r, { tier2Value: n }));
              }),
              d.forEach(function (e) {
                var t = e.id,
                  n = e.value,
                  r = p.get(t);
                p.set(t, babelHelpers.extends({}, r, { tier3Value: n }));
              }),
              m.forEach(function (e) {
                var t = e.id,
                  n = e.value,
                  r = p.get(t);
                p.set(t, babelHelpers.extends({}, r, { tier4Value: n }));
              }));
            var _ = Array.from(p.entries()).map(function (t) {
                var n = t[0],
                  r = t[1],
                  o = r.tier1Value,
                  a = r.tier2Value,
                  i = r.tier3Value,
                  l = r.tier4Value,
                  s = e.$AdsMgmtAdgroupDynamicStoreSource$p_7(n, o, a, i, l);
                return { key: n, value: s };
              }),
              f = [],
              g = [],
              h = _.map(function (e) {
                var t,
                  n = e.value;
                return n != null && n.isEmpty()
                  ? (f.push(e.key), null)
                  : n != null &&
                      n.isDone() &&
                      r("isEmptyObject")(
                        (t = n == null ? void 0 : n.getValue()) != null
                          ? t
                          : {},
                      )
                    ? (g.push(e.key), null)
                    : e;
              }).filter(Boolean);
            return (
              f.length > 0 &&
                O(1, function () {
                  r("FBLogger")("relay_ads_manager", i.id).warn(
                    "empty result in loader for ids %s",
                    f.slice(0, 20).join(","),
                  );
                }),
              g.length > 0 &&
                O(1, function () {
                  r("FBLogger")("relay_ads_manager", i.id).warn(
                    "empty result value in loader for ids %s",
                    g.slice(0, 20).join(","),
                  );
                }),
              r("observeRuntimeType")(
                h,
                "AdsMgmtAdgroupDynamicStoreSource.__getCached.return",
              )
            );
          }),
          (n.__createLoadingRecordsInRelayStore = function (t) {
            r("observeRuntimeType")(
              t,
              "AdsMgmtAdgroupDynamicStoreSource.__createLoadingRecordsInRelayStore.ids",
            );
            var e = t.filter(function (e) {
              return r("isTruthy")(e) && e !== "null" && e !== "undefined";
            });
            e.length !== 0 && this.updateRecords(e, y, C);
          }),
          (n.__deleteRelayCacheRecords = function (t) {
            r("observeRuntimeType")(
              t,
              "AdsMgmtAdgroupDynamicStoreSource.__deleteRelayCacheRecords.ids",
            );
            var e = "delivery_status",
              n = "issues_info",
              a = "preview_link",
              i = "effective_status";
            o("RelayModern").commitLocalUpdate(
              this.__environment,
              function (r) {
                var o,
                  l = (o = r.getRoot().getLinkedRecords(y)) != null ? o : [];
                for (var s of t) {
                  var u = r.get(s);
                  if ((u == null ? void 0 : u.getType()) === C) {
                    var c = u == null ? void 0 : u.getLinkedRecord(e);
                    c != null && (u == null || u.setValue(void 0, e));
                    var d = u == null ? void 0 : u.getLinkedRecords(n);
                    d != null && (u == null || u.setValue(void 0, n));
                    var m = u == null ? void 0 : u.getValue(a);
                    m != null && (u == null || u.setValue(void 0, a));
                    var p = u == null ? void 0 : u.getValue(i);
                    p != null && (u == null || u.setValue(void 0, i));
                  }
                }
                r.getRoot().setLinkedRecords(l, y);
              },
            );
          }),
          (n.$AdsMgmtAdgroupDynamicStoreSource$p_1 = function (t) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsMgmtAdgroupDynamicStoreSource.#isTier1Fields.fields",
              ),
              r("observeRuntimeType")(
                t.some(function (e) {
                  return v.includes(e);
                }),
                "AdsMgmtAdgroupDynamicStoreSource.#isTier1Fields.return",
              )
            );
          }),
          (n.$AdsMgmtAdgroupDynamicStoreSource$p_2 = function (t) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsMgmtAdgroupDynamicStoreSource.#isTier2Fields.fields",
              ),
              r("observeRuntimeType")(
                t.some(function (e) {
                  return S.includes(e);
                }),
                "AdsMgmtAdgroupDynamicStoreSource.#isTier2Fields.return",
              )
            );
          }),
          (n.$AdsMgmtAdgroupDynamicStoreSource$p_3 = function (t) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsMgmtAdgroupDynamicStoreSource.#isTier3Fields.fields",
              ),
              r("observeRuntimeType")(
                t.some(function (e) {
                  return R.includes(e);
                }),
                "AdsMgmtAdgroupDynamicStoreSource.#isTier3Fields.return",
              )
            );
          }),
          (n.$AdsMgmtAdgroupDynamicStoreSource$p_4 = function (t) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsMgmtAdgroupDynamicStoreSource.#isTier4Fields.fields",
              ),
              r("observeRuntimeType")(
                t.some(function (e) {
                  return L.includes(e);
                }),
                "AdsMgmtAdgroupDynamicStoreSource.#isTier4Fields.return",
              )
            );
          }),
          (n.$AdsMgmtAdgroupDynamicStoreSource$p_6 = function (t, n, o) {
            (r("observeRuntimeType")(
              t,
              "AdsMgmtAdgroupDynamicStoreSource.#handleErrors.idList",
            ),
              r("observeRuntimeType")(
                n,
                "AdsMgmtAdgroupDynamicStoreSource.#handleErrors.err",
              ),
              r("observeRuntimeType")(
                o,
                "AdsMgmtAdgroupDynamicStoreSource.#handleErrors.fields",
              ),
              r("FBLogger")("relay_ads_manager").warn(
                "Received error %s",
                n.message,
              ),
              this.handleFetchQueryError(t, o, n));
          }),
          (n.$AdsMgmtAdgroupDynamicStoreSource$p_5 = function (t, n, o) {
            (r("observeRuntimeType")(
              t,
              "AdsMgmtAdgroupDynamicStoreSource.#handleResponse.idList",
            ),
              r("observeRuntimeType")(
                n,
                "AdsMgmtAdgroupDynamicStoreSource.#handleResponse.fields",
              ),
              r("observeRuntimeType")(
                o,
                "AdsMgmtAdgroupDynamicStoreSource.#handleResponse.data",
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
              (this.$AdsMgmtAdgroupDynamicStoreSource$p_8(a), r("gkx")("8695"))
            ) {
              var i = this.$AdsMgmtAdgroupDynamicStoreSource$p_9(o, a);
              i != null && this.$AdsMgmtAdgroupDynamicStoreSource$p_6(a, i, n);
            }
          }),
          (n.$AdsMgmtAdgroupDynamicStoreSource$p_9 = function (t, n) {
            (r("observeRuntimeType")(
              t,
              "AdsMgmtAdgroupDynamicStoreSource.#createErrorForWrongType.data",
            ),
              r("observeRuntimeType")(
                n,
                "AdsMgmtAdgroupDynamicStoreSource.#createErrorForWrongType.notReturnedIds",
              ));
            var e = t.nodes
              .map(function (e) {
                var t = o("RelayHooks").readInlineData(I, e);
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
                  "AdsMgmtAdgroupDynamicStoreSource.#createErrorForWrongType.return",
                )
              : r("observeRuntimeType")(
                  r("err")(
                    "Correct Id/Type(s) missing from request, got Id/Type(s) %s",
                    e,
                  ),
                  "AdsMgmtAdgroupDynamicStoreSource.#createErrorForWrongType.return",
                );
          }),
          (n.$AdsMgmtAdgroupDynamicStoreSource$p_8 = function (t) {
            (r("observeRuntimeType")(
              t,
              "AdsMgmtAdgroupDynamicStoreSource.#removeInvalidRecordsFromRelayStore.idList",
            ),
              o("RelayModern").commitLocalUpdate(
                this.__environment,
                function (e) {
                  var n,
                    r = (n = e.getRoot().getLinkedRecords(y)) != null ? n : [],
                    o = function (t) {
                      r = r.filter(function (e) {
                        return (e == null ? void 0 : e.getDataID()) !== t;
                      });
                    };
                  for (var a of t) o(a);
                  e.getRoot().setLinkedRecords(r, y);
                },
              ));
          }),
          t
        );
      })(r("ReverseInteropStoreSourceBase"));
    function O(e, t) {
      (r("observeRuntimeType")(
        e,
        "AdsMgmtAdgroupDynamicStoreSource.sampleCall.percentage",
      ),
        r("observeRuntimeType")(
          t,
          "AdsMgmtAdgroupDynamicStoreSource.sampleCall.callback",
        ),
        b ? r("InsecureRandom").random() < e / 100 && t() : t());
    }
    l.default = F;
  },
  98,
);
