__d(
  "AdsPEFilterLiveDataManager",
  [
    "invariant",
    "AdFLEXPreloaderFilterConfig",
    "AdsAccountStore",
    "AdsGraphAPI",
    "AdsInsightsSourceStackUtil",
    "AdsInsightsTimeRange",
    "AdsInsightsTimeRangeUtil",
    "AdsMgmtBudgetCellStoreWarmer",
    "AdsMgmtPreloadingUtils",
    "AdsObjectTypeGraphEdgeNameUtils",
    "AdsObjectTypeUtils",
    "AdsPEAdgroupAvailableIDStore",
    "AdsPEFilterActions",
    "AdsPEFilterAppliedAction",
    "AdsPEFilterDraftIdVerificationErrorAction",
    "AdsPEFilterIdsVerifiedAction",
    "AdsPEFilterLiveDataManagerPreloader",
    "AdsPEFilterResultCountUtils",
    "AdsPEFilterSetToAPIUtil",
    "AdsPEFilterSetUtil",
    "AdsPEPrefetchedIDsAction",
    "AdsPESortLiveUtils",
    "AdsPEStatRangeUIStore",
    "AdsPerfInteractionsController",
    "ExecutionEnvironment",
    "FBLogger",
    "GraphAPIPaging",
    "LocalDateInterval",
    "QPLSharing",
    "adsMgmtRecentCustomLabelWrite",
    "adsPECustomLabelFilterUtils",
    "areEqual",
    "cachedGraphAPI",
    "clearTimeout",
    "debounceCore",
    "forEachObject",
    "getByPath",
    "getErrorSafe",
    "gkx",
    "hasLabelFilter",
    "isIDFilter",
    "isUnpublishedOnlyFilter",
    "performance",
    "performanceNow",
    "promiseAllByKey",
    "promiseDone",
    "qex",
    "setTimeout",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u,
      c,
      d,
      m = {
        CAMPAIGN_GROUP: "campaignGroup",
        CAMPAIGN: "campaign",
        ADGROUP: "adgroup",
      },
      p = [
        "am.table_data_display.change_sort",
        "am.table_data_display.change_secondary_sort",
      ],
      _ = ["campaignGroup", "campaign", "adgroup"],
      f = new Map([
        ["campaignGroup", "campaignGroupIDs"],
        ["campaign", "campaignIDs"],
        ["adgroup", "adgroupIDs"],
        ["uniqueAdCreative", "uniqueAdCreativeVisualHashes"],
      ]),
      g = 5e3,
      h = 150,
      y = 500,
      C = 2e3,
      b = 500,
      v = Promise.resolve([]),
      S = new Set();
    function R(e) {
      var t = {};
      return (
        e.forEach(function (e, n) {
          (typeof n == "string" || n instanceof String || s(0, 1844),
            (t[n] = e));
        }),
        t
      );
    }
    function L(e, t, n) {
      var a = e[n] || S,
        i = t.getFilterSetFor(n);
      if (r("isUnpublishedOnlyFilter")(i)) return i;
      i = o("AdsPEFilterSetToAPIUtil").transformToAPISpec(i);
      var l = i.some(r("isIDFilter"));
      return (
        l || i.push({ field: "id", operator: "IN", value: Array.from(a) }),
        i
      );
    }
    function E(e, t, n) {
      var o = t != null ? t : 100,
        a = 0,
        i = function (t) {
          var e = Date.now(),
            n = window.setTimeout(t, o);
          return (e - a > o && (t(), window.clearTimeout(n)), (a = e), n);
        };
      return r("debounceCore")(e, o, n, i);
    }
    var k = new WeakSet();
    function I(t, n) {
      try {
        for (
          var o = (e || (e = r("performance"))).getEntriesByType("resource"),
            a = null,
            i = o.length - 1;
          i >= 0;
          i--
        ) {
          var l = o[i];
          if (l.startTime < n) break;
          l.initiatorType === "xmlhttprequest" &&
            l.name.includes(t) &&
            !k.has(l) &&
            (a = l);
        }
        if (a != null) {
          k.add(a);
          var s = a,
            u = s.fetchStart,
            c = {
              int: {
                rt_fetch_start_ms: Math.round(u - n),
                rt_response_end_ms: Math.round(a.responseEnd - u),
              },
              string: {},
            };
          return (
            a.requestStart !== 0 &&
              ((c.int.rt_connect_ms = Math.round(
                a.connectEnd - a.connectStart,
              )),
              (c.int.rt_request_start_ms = Math.round(a.requestStart - u)),
              (c.int.rt_response_start_ms = Math.round(a.responseStart - u)),
              a.nextHopProtocol !== "" &&
                (c.string.rt_protocol = a.nextHopProtocol)),
            c
          );
        }
      } catch (e) {}
      return null;
    }
    var T = (function () {
        function e() {
          var e = this;
          ((this.$16 = !1),
            (this.$19 = function (t, n, o, a, l, s, u, c, d, m, p, _) {
              var f = e.$22(n, s, o),
                g = [i.id + "._preloadIDsForFilterSet"];
              r("promiseDone")(
                e.$23(t, f, a, l, s, u, c, d, m, p, "prefetch", [g], _),
                function (t) {
                  return e.$24(t);
                },
              );
            }),
            (this.$18 = function (
              t,
              n,
              a,
              i,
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
            ) {
              var C;
              (g === void 0 && (g = !1),
                h === void 0 && (h = !1),
                y === void 0 && (y = 0));
              var b = t.guardEnabled,
                v = (C = t.version) != null ? C : e.$21(),
                S = b
                  ? function () {
                      return (
                        v === e.$1 &&
                        t.accountID ===
                          r("AdsAccountStore").getSelectedAccountID()
                      );
                    }
                  : void 0;
              if ((b || (e.$14 = null), u !== "topline")) {
                var R = [u];
                r("promiseDone")(
                  e.$25(n, a, i, l, s, R, c, d, m, p, _, g, h),
                  function (n) {
                    (b &&
                      t.accountID !==
                        r("AdsAccountStore").getSelectedAccountID()) ||
                      (e.$26(n, v, t, y, h),
                      (f == null ? void 0 : f.sort) === !0 &&
                        v === e.$1 &&
                        e.$27(n[u], u, v, S));
                  },
                  function (n) {
                    (!b ||
                      (v === e.$1 &&
                        t.accountID ===
                          r("AdsAccountStore").getSelectedAccountID())) &&
                      (S == null
                        ? o("AdsPEFilterActions").loadFilteredIDsError(n, f)
                        : o("AdsPEFilterActions").loadFilteredIDsError(
                            n,
                            f,
                            S,
                          ));
                  },
                );
              }
            }),
            (this.$29 = function (t, n) {
              var o = r("AdsPEStatRangeUIStore").getComparisonOrNull(),
                a = r("AdsPEStatRangeUIStore").getRangeType(),
                i = r("AdsPEStatRangeUIStore").getStatRangeString(n),
                l = !0;
              return e.$30(t, o, a, i, n, l);
            }),
            (this.$30 = function (e, t, n, a, l, s) {
              var u = new Map([
                ["limit", s ? 0 : 1],
                ["filtering", e],
                [
                  "am_call_tags",
                  {
                    data_manager: i.id,
                    fetch_type: s ? "summary" : "filter_existence",
                  },
                ],
              ]);
              if (
                (s && u.set("summary", "true"),
                u.set("date_preset", n),
                a && a.start && a.end)
              ) {
                var c = r("LocalDateInterval").fromStrings(a.start, a.end),
                  d = o("AdsInsightsTimeRangeUtil").intervalToAPIParams(c),
                  m;
                if (t && t.start && t.end) {
                  var p = r("LocalDateInterval").fromStrings(t.start, t.end);
                  m = o(
                    "AdsInsightsTimeRangeUtil",
                  ).toBenchmarkTimeRangesAPIParams(
                    r("AdsInsightsTimeRange").interval(c),
                    r("AdsInsightsTimeRange").interval(p),
                    l,
                  );
                }
                (m
                  ? u.set("comparison_time_ranges", m.comparison_time_ranges)
                  : u.set("time_range", d),
                  n != null && u.set("time_range", void 0));
              }
              return u;
            }),
            (this.$1 = 0),
            (this.$2 = 0),
            (this.$3 = 0),
            (this.$4 = 0),
            (this.$13 = new Map()),
            (this.$14 = null),
            (this.$15 = null),
            p.forEach(function (t) {
              return r("AdsPerfInteractionsController").addEventListener(
                t,
                "end",
                function (t) {
                  var n = t.interactionID;
                  ((e.$15 = n), e.$17());
                },
              );
            }),
            (this.$5 = E(this.$18, h, this)),
            (this.$6 = E(this.$18, y, this)),
            (this.$7 = E(this.$19, C, this)),
            (this.$8 = new Map()),
            _.forEach(function (t) {
              return e.$8.set(t, E(e.$19, C, e));
            }),
            (this.$9 = E(this.$19, b, this)),
            (this.$10 = new Map()),
            _.forEach(function (t) {
              return e.$10.set(t, E(e.$19, b, e));
            }));
        }
        var t = e.prototype;
        return (
          (t.loadIDsForFilterSet = function (
            t,
            n,
            o,
            a,
            i,
            l,
            s,
            u,
            c,
            d,
            m,
            p,
            _,
            f,
          ) {
            (_ === void 0 && (_ = !1), f === void 0 && (f = !1));
            var e =
                l !== "topline" &&
                t === r("AdsAccountStore").getSelectedAccountID() &&
                this.$20(),
              g = {
                accountID: t,
                guardEnabled: e,
                version: e ? this.$21() : null,
              };
            e && (this.$14 = null);
            var h = r("qex")._("5880") === !0 ? this.$6 : this.$5,
              y = ++this.$3;
            h(g, t, n, o, a, i, l, s, u, c, d, m, p, _, f, y);
          }),
          (t.hasPendingLoad = function () {
            return this.$4 < this.$3;
          }),
          (t.preloadIDsForFilterSet = function (
            t,
            n,
            o,
            a,
            i,
            l,
            s,
            u,
            c,
            d,
            m,
            p,
          ) {
            p === void 0 && (p = !1);
            var e = null;
            if (p) {
              var _;
              e = (_ = this.$10.get(l)) != null ? _ : this.$9;
            } else {
              var f,
                g = r("qex")._("432") === !0,
                h = r("gkx")("30246");
              e =
                g || h ? ((f = this.$8.get(l)) != null ? f : this.$7) : this.$7;
            }
            e(t, n, o, a, i, l, s, u, c, d, m, p);
          }),
          (t.$20 = function () {
            try {
              return r("qex")._("1478") === !0;
            } catch (e) {
              return (
                this.$16 ||
                  ((this.$16 = !0),
                  r("FBLogger")("am_speed")
                    .catching(r("getErrorSafe")(e))
                    .mustfix(
                      "Failed to read table ID request guard QE; using legacy",
                    )),
                !1
              );
            }
          }),
          (t.$27 = function (t, n, r, o) {
            var e = t == null ? void 0 : t.sortCandidateCap;
            n !== m.ADGROUP ||
              e == null ||
              e <= 0 ||
              ((this.$14 = {
                candidateCap: e,
                isRequestCurrent: o,
                version: r,
              }),
              this.$28() || this.$17());
          }),
          (t.$28 = function () {
            var e = r("AdsPerfInteractionsController")
              .getAllOngoingInteraction()
              .get("am.table");
            return (
              e != null &&
              p.includes(e.interaction) &&
              e.interactionID !== this.$15
            );
          }),
          (t.$17 = function () {
            var e = this.$14;
            ((this.$14 = null),
              e != null &&
                e.version === this.$1 &&
                (e.isRequestCurrent == null
                  ? o("AdsPEFilterActions").showSortCandidateCapToast(
                      e.candidateCap,
                    )
                  : o("AdsPEFilterActions").showSortCandidateCapToast(
                      e.candidateCap,
                      e.isRequestCurrent,
                    )));
          }),
          (t.$31 = function (t, n) {
            var e = o(
              "AdsPEFilterResultCountUtils",
            ).getSupportedFilteredResultCountLevel(t.selectedAdObjectLevel);
            if (e == null)
              return {
                key: t.key,
                result: { status: "unsupported_level" },
                type: "result",
              };
            if (o("AdsPEFilterResultCountUtils").hasDraftFilter(t.filterSet))
              return {
                key: t.key,
                result: { status: "draft_filter_unsupported" },
                type: "result",
              };
            try {
              var a,
                i = t.filterSet,
                l = new Map();
              (a = t.selectedIDsByLevel) == null ||
                a.forEach(function (e, t) {
                  return l.set(t, Array.from(e));
                });
              var u = this.$22(i, e, l),
                c = o("AdsPEFilterSetUtil").toMultiLevelAPISpec(u),
                d = o(
                  "AdsObjectTypeGraphEdgeNameUtils",
                ).getGraphEdgeNameForAdLevel(e, !0),
                m = n.countStrategy === "exact_count",
                p = this.$30(
                  c,
                  n.comparisonDateTimeRange,
                  n.datePreset,
                  n.dateTimeRange,
                  n.timezoneID,
                  m,
                );
              if (!m) {
                var _ = o("AdsObjectTypeUtils").getIdentifierFieldForAdLevel(e);
                (_ != null || s(0, 174368), p.set("fields", _));
              }
              return (
                p.set("ad_draft_id", n.draftID),
                {
                  accountID: n.accountID,
                  adObjectLevel: t.selectedAdObjectLevel,
                  apiParams: R(p),
                  countStrategy: n.countStrategy,
                  edge: d,
                  key: t.key,
                  type: "request",
                }
              );
            } catch (e) {
              return (
                r("FBLogger")("ads_pe_filter_result_count")
                  .catching(r("getErrorSafe")(e))
                  .mustfix("Failed to prepare filtered result count scenario"),
                {
                  key: t.key,
                  result: { status: "request_error" },
                  type: "result",
                }
              );
            }
          }),
          (t.startTotalResultCountScenarioRun = function (t, n, a) {
            for (
              var e = this,
                l = !1,
                s = new Map(),
                u = t.map(function (t) {
                  return e.$31(t, n);
                }),
                c = 0,
                d = function () {
                  if (l) return Promise.resolve();
                  var e = c;
                  if (((c += 1), e >= u.length)) return Promise.resolve();
                  var t = u[e],
                    n;
                  return (
                    t.type === "request"
                      ? (n = o(
                          "AdsPEFilterResultCountUtils",
                        ).scheduleFilteredResultCountRequest(
                          t,
                          i.id,
                          function () {
                            return !l;
                          },
                        ))
                      : (n = Promise.resolve(t.result)),
                    n.then(function (e) {
                      if (!l) {
                        if ((s.set(t.key, e), a != null))
                          try {
                            a(t.key, e);
                          } catch (e) {
                            r("FBLogger")("ads_pe_filter_result_count")
                              .catching(r("getErrorSafe")(e))
                              .mustfix(
                                "Failed to report filtered result count",
                              );
                          }
                        return d();
                      }
                    })
                  );
                },
                m = [],
                p = Math.min(
                  o("AdsPEFilterResultCountUtils")
                    .FILTER_RESULT_COUNT_CONCURRENCY,
                  u.length,
                ),
                _ = 0;
              _ < p;
              _++
            )
              m.push(d());
            return {
              cancel: function () {
                l = !0;
              },
              promise: Promise.all(m).then(function () {
                return s;
              }),
            };
          }),
          (t.getTotalResultsCountWithFilters = async function (t, n, a) {
            var e,
              l,
              s =
                (e =
                  (l = r("AdsAccountStore").getSelectedAccount().getValue()) ==
                  null
                    ? void 0
                    : l.account_id) != null
                  ? e
                  : "";
            if (s === "") return 0;
            var u = this.$29(o("AdsPEFilterSetUtil").toMultiLevelAPISpec(t), a),
              c = await o(
                "AdsPEFilterResultCountUtils",
              ).requestFilteredResultCount(
                {
                  accountID: s,
                  adObjectLevel: n,
                  apiParams: R(u),
                  countStrategy: "exact_count",
                  edge: o(
                    "AdsObjectTypeGraphEdgeNameUtils",
                  ).getAdObjectLevelToLightEdgeName(n),
                  key: "legacy",
                  type: "request",
                },
                i.id,
                "user_initiated",
              );
            return c.status === "success" ? c.totalCount : 0;
          }),
          (t.checkFilteredIDs = function (t, n, a, l, s, u) {
            var e = this,
              c,
              d = this.$32(),
              m = function (o, a) {
                return e.$33(t, n, o, a);
              },
              p = function (t) {
                return L(s, a, t);
              };
            (r("isUnpublishedOnlyFilter")(l)
              ? (c = l.toAPI())
              : (c = o("AdsPEFilterSetUtil").toMultiLevelAPISpec(l)),
              r("promiseDone")(
                r("promiseAllByKey")({
                  campaignGroup: m("campaigns", p("campaignGroup")),
                  campaign: m("adsets", p("campaign")),
                  campaignGroupMultiLevel: m("campaigns", c),
                  campaignMultiLevel: m("adsets", c),
                }),
                function (t) {
                  d === e.$2 &&
                    r("AdsPEFilterIdsVerifiedAction").dispatch(
                      { idsByLevel: t, partiallyFilteredObjects: u },
                      {
                        line: "1069",
                        module: "AdsPEFilterLiveDataManager.js",
                        moduleID: i.id,
                      },
                    );
                },
                function (e) {
                  r("gkx")("11868") ||
                    r("AdsPEFilterDraftIdVerificationErrorAction").dispatch(
                      { error: e },
                      {
                        line: "1080",
                        module: "AdsPEFilterLiveDataManager.js",
                        moduleID: i.id,
                      },
                    );
                },
              ));
          }),
          (t.$21 = function () {
            return ++this.$1;
          }),
          (t.$32 = function () {
            return ++this.$2;
          }),
          (t.getIDsForFilterSetWithPromise = function (t) {
            var e = t.currentLevel,
              n = t.filterSet,
              a = t.selectedIDsMap,
              l = this.$22(n, e, a),
              s =
                !!t.filterSet &&
                (r("hasLabelFilter")(t.filterSet) ||
                  o("adsPECustomLabelFilterUtils").hasCustomLabelFilter(
                    t.filterSet,
                  )),
              u = [i.id + "._getDataForLevel"];
            return this.$23(
              t.accountID,
              l,
              t.sortInfoMap,
              t.draftID,
              t.currentLevel,
              t.pagingData,
              t.dateTimeRange,
              t.timezoneID,
              t.comparisonDateTimeRange,
              t.datePreset,
              "dd",
              [u],
              s,
            );
          }),
          (t.$25 = function (t, n, o, a, l, s, u, c, d, m, p, _, f) {
            var e = this;
            (_ === void 0 && (_ = !1), f === void 0 && (f = !1));
            var g = {};
            return (
              s.forEach(function (r) {
                var s = e.$22(n, r, o),
                  h = [i.id + "._getDataForLevels"];
                g[r] = e.$23(t, s, a, l, r, u, c, d, m, p, "dd", [h], _, f);
              }),
              r("promiseAllByKey")(g)
            );
          }),
          (t.getLevelFilterSet = function (t, n, r) {
            return o("AdsPEFilterSetToAPIUtil")
              .computeChildFilterSetWithSelectedParentIDs(t, n, r)
              .get(n);
          }),
          (t.$22 = function (t, n, a) {
            var e,
              i = this.getLevelFilterSet(t, n, a),
              l =
                r("AdFLEXPreloaderFilterConfig") == null ||
                (e = r("AdFLEXPreloaderFilterConfig").get()) == null
                  ? void 0
                  : e.toolBasedFilter;
            return (
              l != null &&
                r("gkx")("21201") &&
                (i = o("AdsPEFilterSetToAPIUtil").addFilterToFilterSet(l, i)),
              i
            );
          }),
          (t.$23 = function (t, n, a, i, l, s, u, c, d, m, p, _, f, g) {
            if (
              (f === void 0 && (f = !1),
              g === void 0 && (g = !1),
              r("isUnpublishedOnlyFilter")(n) || l === "uniqueAdCreative")
            )
              return Promise.resolve({ ids: [], totalCount: 0, level: l });
            var e = o("AdsPEFilterSetUtil").toMultiLevelAPISpec(n),
              h = o(
                "AdsObjectTypeGraphEdgeNameUtils",
              ).getGraphEdgeNameForAdLevel(l, !0);
            return this.$34(
              t,
              i,
              l,
              e,
              s,
              h,
              a[l],
              u,
              c,
              d,
              m,
              f,
              void 0,
              p,
              _,
              g,
            );
          }),
          (t.$33 = function (t, n, a, l) {
            if (
              r("isUnpublishedOnlyFilter")(l) ||
              o("AdsPEFilterSetUtil").hasEmptyIDFilter(l)
            )
              return v;
            var e = new Map([
              ["filtering", l],
              ["fields", "id"],
              ["limit", 5e3],
            ]);
            !n.isLoading() &&
              n.hasValue() &&
              e.set("ad_draft_id", n.getValue());
            var s = R(e);
            return o("AdsGraphAPI")
              .get(i.id)
              .adaccount(t)
              .edge(a)
              .batched()
              .get(s)
              .then(o("GraphAPIPaging").allPages())
              .then(function (e) {
                return e.data;
              });
          }),
          (t.$35 = function (t, n) {
            return (
              o("AdsObjectTypeGraphEdgeNameUtils").getAdLevelForGraphEdgeName(
                t,
              ) === n
            );
          }),
          (t.$34 = function (t, n, a, l, m, p, _, f, g, h, y, C, b, v, S, L) {
            (C === void 0 && (C = !1),
              b === void 0 && (b = !1),
              L === void 0 && (L = !1));
            var e = 0,
              E = this.calculatePagingLimits(m);
            this.$35(p, a) && (e = E.pagingLimit);
            var k = o("AdsObjectTypeUtils").getIdentifierFieldForAdLevel(a);
            k || s(0, 1846, a);
            var T = this.buildLightRequestParams(
                n,
                a,
                l,
                p,
                f,
                g,
                h,
                y,
                E,
                _,
                b,
                L,
              ),
              D = babelHelpers.extends(
                { data_manager: i.id, fetch_type: v },
                this.$35(p, a) ? this.getKnownAdCountCallTags(a) : {},
              );
            T.set("am_call_tags", D);
            var x = R(T),
              $ = o("AdsGraphAPI")
                .get(o("AdsInsightsSourceStackUtil").repr(S))
                .adaccount(t)
                .edge(p)
                .preloadedBy(
                  r("AdsPEFilterLiveDataManagerPreloader").preloader,
                  o("AdsMgmtPreloadingUtils").defaultConfig,
                  {
                    fieldComparators: {
                      ad_draft_id: function (t, n) {
                        return t != null && n == null
                          ? !0
                          : (u || (u = r("areEqual")))(t, n);
                      },
                    },
                  },
                ),
              P = r("cachedGraphAPI")($, ["am_call_tags"]).cacheFor(2);
            (P.setReturnIsCached(),
              (C ||
                ((o("AdsPESortLiveUtils").isSortByCustomLabel(_) ||
                  o(
                    "adsPECustomLabelFilterUtils",
                  ).hasCustomLabelFilterInAPISpec(l)) &&
                  o(
                    "adsMgmtRecentCustomLabelWrite",
                  ).shouldSkipCacheAfterCustomLabelWrite($, x))) &&
                (P = P.clearCache()));
            var N = r("qex")._("631") === !0,
              M = r("gkx")("30247"),
              w = N || M ? "per_level" : "shared";
            r("QPLSharing").emitPoint("LOAD_TABLE", "FETCH_LIGHT_EDGE_START", {
              data: {
                string: {
                  adObjectType: a,
                  fetchType: v,
                  preloadDebounceArm: w,
                },
              },
            });
            var A = (c || (c = r("performanceNow")))();
            return P.get(x)
              .then(o("GraphAPIPaging").allPages(e))
              .then(function (e) {
                var t,
                  n = e.data.map(function (e) {
                    return e[k];
                  }),
                  o = Math.round((c || (c = r("performanceNow")))() - A),
                  i = e.__isCached === !0 ? null : I($.path, A),
                  l = {};
                return (
                  (d || (d = r("ExecutionEnvironment"))).canUseDOM &&
                    (l = { visibility_state: document.visibilityState }),
                  r("QPLSharing").emitPoint(
                    "LOAD_TABLE",
                    "FETCH_LIGHT_EDGE_DONE",
                    {
                      data: {
                        int: babelHelpers.extends(
                          { requestTimeMs: o, objectCount: n.length },
                          i == null ? void 0 : i.int,
                        ),
                        string: babelHelpers.extends(
                          {
                            adObjectType: a,
                            fetchType: v,
                            preloadDebounceArm: w,
                          },
                          l,
                          i == null ? void 0 : i.string,
                        ),
                        bool: { isCached: (t = e.__isCached) != null ? t : !1 },
                      },
                    },
                  ),
                  {
                    ids: n,
                    totalCount: r("getByPath")(
                      e,
                      ["summary", "total_count"],
                      0,
                    ),
                    sortCandidateCap: r("getByPath")(e, [
                      "summary",
                      "sort_candidate_cap",
                    ]),
                    level: a,
                    isCached: e.__isCached,
                  }
                );
              })
              .catch(function (e) {
                throw (
                  r("QPLSharing").emitPoint(
                    "LOAD_TABLE",
                    "FETCH_LIGHT_EDGE_ERROR",
                    {
                      data: {
                        int: {
                          requestTimeMs: Math.round(
                            (c || (c = r("performanceNow")))() - A,
                          ),
                        },
                        string: {
                          adObjectType: a,
                          fetchType: v,
                          preloadDebounceArm: w,
                          errorMessage: String(
                            e instanceof Error ? e.message : "",
                          ).slice(0, 200),
                        },
                      },
                    },
                  ),
                  e
                );
              });
          }),
          (t.getKnownAdCountCallTags = function (t) {
            if (t !== "adgroup") return {};
            var e = r("AdsPEAdgroupAvailableIDStore").getAvailableCount();
            return e > 0 ? { known_ad_count: String(e) } : {};
          }),
          (t.buildLightRequestParams = function (
            t,
            n,
            r,
            a,
            i,
            l,
            u,
            c,
            d,
            m,
            p,
            _,
          ) {
            (p === void 0 && (p = !1), _ === void 0 && (_ = !1));
            var e = o("AdsObjectTypeUtils").getIdentifierFieldForAdLevel(n);
            e || s(0, 1846, n);
            var f = o("AdsPESortLiveUtils").getSortParams(m),
              g = this.buildAPIParams(t, n, r, a, i, l, u, c, d, p, _);
            return (g.set("sort", f), g.set("fields", e), g);
          }),
          (t.buildAPIParams = function (t, n, a, i, l, s, u, c, d, m, p) {
            (m === void 0 && (m = !1), p === void 0 && (p = !1));
            var e = new Map([["limit", 0]]);
            if (
              (p || e.set("summary", !0),
              !t.isLoading() &&
                t.hasValue() &&
                e.set("ad_draft_id", t.getValue()),
              this.$35(i, n) && !m)
            ) {
              if (
                (d != null && e.set("limit", d.apiLimit),
                e.set("date_preset", c),
                l && l.start && l.end)
              ) {
                var _ = r("LocalDateInterval").fromStrings(l.start, l.end),
                  f = o("AdsInsightsTimeRangeUtil").intervalToAPIParams(_),
                  g;
                if (u && u.start && u.end) {
                  var h = r("LocalDateInterval").fromStrings(u.start, u.end);
                  g = o(
                    "AdsInsightsTimeRangeUtil",
                  ).toBenchmarkTimeRangesAPIParams(
                    r("AdsInsightsTimeRange").interval(_),
                    r("AdsInsightsTimeRange").interval(h),
                    s,
                  );
                }
                g
                  ? e.set("comparison_time_ranges", g.comparison_time_ranges)
                  : e.set("time_range", f);
              }
              c != null && e.set("time_range", void 0);
            }
            return (e.set("filtering", a), e);
          }),
          (t.calculatePagingLimits = function (t) {
            var e = { apiLimit: 0, pagingLimit: 0 },
              n = (t.currentPage + 1) * t.pageSize;
            return ((e.pagingLimit = n), (e.apiLimit = Math.min(n, g)), e);
          }),
          (t.$26 = function (t, n, a, l, s) {
            var e = this;
            s === void 0 && (s = !1);
            var u = a.guardEnabled;
            if (
              !(
                n !== this.$1 ||
                (u &&
                  a.accountID !== r("AdsAccountStore").getSelectedAccountID())
              )
            ) {
              (r("clearTimeout")(this.$12), r("clearTimeout")(this.$11));
              var c = {
                  campaignGroupIDs: [],
                  campaignIDs: [],
                  adgroupIDs: [],
                  uniqueAdCreativeVisualHashes: [],
                },
                d = {
                  adAccount: void 0,
                  campaignGroup: void 0,
                  campaign: void 0,
                  adgroup: void 0,
                  uniqueAdCreative: void 0,
                  topline: void 0,
                  opportunities: void 0,
                  privacyInfoCenter: void 0,
                  product: void 0,
                },
                m = !1;
              if (
                (r("forEachObject")(t, function (e, t) {
                  if (t !== "topline") {
                    e.isCached === !0 && (m = !0);
                    var n = f.get(t);
                    (n &&
                      (c[n] = e.ids.map(function (e) {
                        return String(e);
                      })),
                      s || (d[t] = e.totalCount));
                  }
                }),
                o("AdsMgmtBudgetCellStoreWarmer").warmBudgetCellStores(c),
                m)
              ) {
                var p = r("qex")._("1739") === !0 || r("qex")._("4626") === !0,
                  _ = r("gkx")("30424"),
                  g = p || _;
                this.$12 = r("setTimeout")(function () {
                  if (
                    !(
                      u &&
                      (n !== e.$1 ||
                        a.accountID !==
                          r("AdsAccountStore").getSelectedAccountID())
                    )
                  ) {
                    if (g) {
                      ((e.$4 = l),
                        r("AdsPEFilterAppliedAction").dispatch(
                          { filteredIDs: c, totalCounts: d },
                          {
                            line: "1764",
                            module: "AdsPEFilterLiveDataManager.js",
                            moduleID: i.id,
                          },
                        ));
                      return;
                    }
                    e.$11 = r("setTimeout")(function () {
                      (u &&
                        (n !== e.$1 ||
                          a.accountID !==
                            r("AdsAccountStore").getSelectedAccountID())) ||
                        ((e.$4 = l),
                        r("AdsPEFilterAppliedAction").dispatch(
                          { filteredIDs: c, totalCounts: d },
                          {
                            line: "1779",
                            module: "AdsPEFilterLiveDataManager.js",
                            moduleID: i.id,
                          },
                        ));
                    }, 0);
                  }
                }, 0);
              } else
                ((this.$4 = l),
                  r("AdsPEFilterAppliedAction").dispatch(
                    { filteredIDs: c, totalCounts: d },
                    {
                      line: "1787",
                      module: "AdsPEFilterLiveDataManager.js",
                      moduleID: i.id,
                    },
                  ));
            }
          }),
          (t.$24 = function (t) {
            var e = t.level;
            if (e === "campaignGroup" || e === "campaign" || e === "adgroup") {
              var n = this.$13.get(e);
              if (
                n != null &&
                n.totalCount === t.totalCount &&
                (u || (u = r("areEqual")))(n.ids, t.ids)
              )
                return;
              (this.$13.set(e, t),
                r("AdsPEPrefetchedIDsAction").dispatch(t, {
                  line: "1810",
                  module: "AdsPEFilterLiveDataManager.js",
                  moduleID: i.id,
                }));
            }
          }),
          e
        );
      })(),
      D = new T();
    l.default = D;
  },
  98,
);
