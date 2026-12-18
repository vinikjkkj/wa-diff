__d(
  "WAWebPrepareBusinessBroadcastProHomeFlow",
  [
    "CometRelay",
    "WALogger",
    "WATimeUtils",
    "WAWebBBCampaignIssueLogs",
    "WAWebBizBroadcastProAccountInsightsProvider.react",
    "WAWebBizBroadcastProAccountInsightsQuery",
    "WAWebBizBroadcastProAccountInsightsSearch",
    "WAWebBizBroadcastProAccountInsightsWindow",
    "WAWebBizBroadcastProAccountPerformance.react",
    "WAWebBizBroadcastProAudienceQueryLoader",
    "WAWebBizBroadcastProAudienceTableQuery",
    "WAWebBizBroadcastProCampaignIssuePaymentAction.react",
    "WAWebBizBroadcastProCampaignQueryLoader",
    "WAWebBizBroadcastProCampaignStatusRefreshQuery",
    "WAWebBizBroadcastProCampaignTableQuery",
    "WAWebBizBroadcastProHomeAudienceTable.react",
    "WAWebBizBroadcastProHomeBroadcastTable.react",
    "WAWebBizBroadcastProOnboardingStatus",
    "WAWebBizBroadcastProOnboardingStatusType",
    "WAWebBizBroadcastProRelayEnvironment",
    "WAWebBizBroadcastProSubscriberPoolStateQuery",
    "WAWebBizBroadcastProTopBroadcasts.react",
    "WAWebBizBroadcastsHomeStrings",
    "WAWebBroadcastConsts",
    "WAWebBusinessBroadcastHomeQPLLogger",
    "WAWebBusinessBroadcastProHomeFlowBoundary",
    "WAWebBusinessBroadcastUserJourneyLogger",
    "WAWebBusinessBroadcastsGatingUtils",
    "WAWebCmd",
    "WAWebDrawerManager",
    "WAWebErrorBoundary.react",
    "WAWebLoadingDrawer.react",
    "WAWebNullFunc",
    "WAWebToast.react",
    "WAWebToastManager",
    "getErrorSafe",
    "nullthrows",
    "react",
    "useWAWebAsync",
    "useWAWebBizBroadcastProSubscriberPoolSetup",
    "useWAWebListener",
    "useWAWebOnUnmount",
    "useWAWebStableCallback",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c,
      d,
      m = d || (d = o("react")),
      p = d,
      _ = p.Suspense,
      f = p.createContext,
      g = p.useCallback,
      h = p.useContext,
      y = p.useEffect,
      C = p.useLayoutEffect,
      b = p.useMemo,
      v = p.useRef,
      S = p.useState,
      R = p.useTransition,
      L = f(null);
    function E(e, t) {
      o("WAWebDrawerManager").DrawerManager.openDrawerFullscreen(
        m.jsx(k, { entryPoint: e, onClose: B }),
        t,
      );
    }
    function k(t) {
      var n = t.entryPoint,
        a = t.initialTab,
        i = t.onClose,
        l = t.openBroadcastSettings,
        s = t.openComposer,
        u = t.openContactImport,
        c = t.openCustomerBasePanel,
        d = t.openDataSharingPanel;
      C(
        function () {
          return (
            o(
              "WAWebBusinessBroadcastHomeQPLLogger",
            ).BusinessBroadcastHomeQPLLogger.start(n),
            function () {
              return o(
                "WAWebBusinessBroadcastHomeQPLLogger",
              ).BusinessBroadcastHomeQPLLogger.dropIfActive();
            }
          );
        },
        [n],
      );
      var p = r("useWAWebAsync")(
          async function (t) {
            try {
              var m = await I(
                n,
                a,
                i,
                c === !0,
                d === !0,
                l === !0,
                u === !0,
                s === !0,
              );
              return (t.aborted && m.dispose(), m);
            } catch (n) {
              throw (
                t.aborted ||
                  (o("WALogger")
                    .ERROR(
                      e ||
                        (e = babelHelpers.taggedTemplateLiteralLoose([
                          "Failed to prepare BB Pro Home data",
                        ])),
                    )
                    .catching(r("getErrorSafe")(n))
                    .sendLogs("bb-pro-home-prepare-failed"),
                  o(
                    "WAWebBusinessBroadcastHomeQPLLogger",
                  ).BusinessBroadcastHomeQPLLogger.end(3),
                  i(),
                  O()),
                n
              );
            }
          },
          [n, a, i, l, c, d, u, s],
        ),
        f = p.value;
      y(
        function () {
          if (f != null) return f.dispose;
        },
        [f],
      );
      var g = m.jsx(r("WAWebLoadingDrawer.react"), {
        error: !1,
        testid: "business-broadcast-pro-home-loading-drawer",
      });
      return f == null ? g : m.jsx(_, { fallback: g, children: f.content });
    }
    k.displayName = k.name + " [from " + i.id + "]";
    async function I(e, t, n, a, i, l, u, c) {
      var d;
      (d = o(
        "WAWebBusinessBroadcastHomeQPLLogger",
      )).BusinessBroadcastHomeQPLLogger.pointOnce(
        d.BusinessBroadcastHomeQPLPoints.PRO_RELAY_ENVIRONMENT_FETCH_START,
      );
      var p = await r("WAWebBizBroadcastProRelayEnvironment")();
      (d.BusinessBroadcastHomeQPLLogger.pointOnce(
        d.BusinessBroadcastHomeQPLPoints.PRO_RELAY_ENVIRONMENT_FETCH_END,
      ),
        d.BusinessBroadcastHomeQPLLogger.pointOnce(
          d.BusinessBroadcastHomeQPLPoints.CAMPAIGNS_FETCH_START,
        ));
      var _ = o(
          "WAWebBizBroadcastProCampaignQueryLoader",
        ).preloadProCampaignQuery(p),
        f;
      try {
        f = o(
          "WAWebBizBroadcastProAudienceQueryLoader",
        ).preloadProAudienceQuery(p);
      } catch (e) {
        throw (_.dispose(), e);
      }
      var g;
      try {
        g = o(
          "WAWebBizBroadcastProSubscriberPoolStateQuery",
        ).preloadSubscriberPoolStateQuery(p);
      } catch (e) {
        throw (_.dispose(), f.dispose(), e);
      }
      var h = null,
        y = null,
        C = !1,
        b = function () {
          if (!C) {
            var e, t, n, r;
            ((C = !0),
              _.dispose(),
              f.dispose(),
              g.dispose(),
              (e = h) == null || e.search.dispose(),
              (t = h) == null || t.totals.dispose(),
              (n = h) == null || n.topBroadcasts.dispose(),
              (r = y) == null || r.dispose());
          }
        };
      try {
        o(
          "WAWebBizBroadcastProOnboardingStatus",
        ).getBizBroadcastProNuxOnboardingStatus() ===
          o("WAWebBizBroadcastProOnboardingStatusType").BBProOnboardingStatus
            .ONBOARDED &&
          o(
            "WAWebBusinessBroadcastsGatingUtils",
          ).isBizBroadcastProAccountInsightsEnabled() &&
          o(
            "WAWebBusinessBroadcastsGatingUtils",
          ).isBizBroadcastProHomeRedesignEnabled() &&
          (h = A(p));
      } catch (e) {
        throw (b(), e);
      }
      if (_.variables.includeIssues === !0)
        try {
          y = o("CometRelay").loadQuery(
            p,
            o("WAWebBizBroadcastProCampaignIssuePaymentAction.react")
              .campaignIssuePaymentQuery,
            {},
            { fetchPolicy: "network-only" },
          );
        } catch (e) {
          o("WALogger")
            .ERROR(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "Failed to preload BB Pro campaign issue billing actions",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("bb-pro-campaign-issue-billing-preload-failed");
        }
      var v = F(f),
        S = m.jsx(T, {
          ProAudienceTable: v,
          accountInsightsQueryRefs: h,
          dispose: b,
          entryPoint: e,
          environment: p,
          initialAudienceQueryRef: f,
          initialQueryRef: _,
          initialSubscriberPoolQueryRef: g,
          initialTab: t,
          onClose: n,
          openBroadcastSettings: l,
          openCustomerBasePanel: a,
          openDataSharingPanel: i,
          openContactImport: u,
          openComposer: c,
        });
      return {
        content: m.jsx(o("CometRelay").RelayEnvironmentProvider, {
          environment: p,
          children:
            y != null
              ? m.jsx(
                  o("WAWebBizBroadcastProCampaignIssuePaymentAction.react")
                    .WAWebBizBroadcastProCampaignIssuePaymentProvider,
                  { initialQueryRef: y, children: S },
                )
              : S,
        }),
        dispose: b,
      };
    }
    function T(e) {
      var t,
        n,
        a = e.ProAudienceTable,
        i = e.accountInsightsQueryRefs,
        l = e.dispose,
        s = e.entryPoint,
        d = e.environment,
        p = e.initialAudienceQueryRef,
        f = e.initialQueryRef,
        h = e.initialSubscriberPoolQueryRef,
        y = e.initialTab,
        C = e.onClose,
        E = e.openBroadcastSettings,
        k = e.openComposer,
        I = e.openContactImport,
        T = e.openCustomerBasePanel,
        x = e.openDataSharingPanel,
        $ = v(new Map());
      r("useWAWebOnUnmount")(function () {
        ($.current.forEach(function (e) {
          e.unsubscribe();
        }),
          $.current.clear(),
          l());
      });
      var N = o("CometRelay").useQueryLoader(
          o("WAWebBizBroadcastProCampaignTableQuery").proCampaignTableQuery,
          f,
        ),
        A = N[0],
        F = N[1],
        O = r("useWAWebStableCallback")(function (e) {
          var t = $.current.get(e);
          t == null || t.unsubscribe();
          var n,
            a = function () {
              n != null && $.current.get(e) === n && $.current.delete(e);
            };
          o("WAWebBizBroadcastProCampaignStatusRefreshQuery")
            .fetchProCampaignStatusRefresh(
              d,
              e,
              (A == null ? void 0 : A.variables.includeIssues) === !0,
            )
            .subscribe({
              complete: a,
              error: function (t) {
                (a(),
                  o("WALogger")
                    .ERROR(
                      u ||
                        (u = babelHelpers.taggedTemplateLiteralLoose([
                          "Failed to refresh BB Pro campaign",
                        ])),
                    )
                    .catching(r("getErrorSafe")(t))
                    .sendLogs("bb-pro-campaign-refresh-failed"));
              },
              start: function (r) {
                ((n = r), $.current.set(e, r));
              },
              unsubscribe: a,
            });
        });
      o("useWAWebListener").useListener(
        o("WAWebCmd").Cmd,
        "biz_broadcast_pro_campaign_invalidated",
        O,
      );
      var B = g(
          function () {
            return o(
              "WAWebBizBroadcastProAudienceQueryLoader",
            ).refreshProAudienceQuery(d);
          },
          [d],
        ),
        W = o("CometRelay").useQueryLoader(
          o("WAWebBizBroadcastProSubscriberPoolStateQuery")
            .subscriberPoolStateQuery,
          h,
        ),
        q = W[0],
        U = W[1],
        V = S(null),
        H = V[0],
        G = V[1],
        z = S("unavailable"),
        j = z[0],
        K = z[1],
        Q = S(0),
        X = Q[0],
        Y = Q[1],
        J = S(0),
        Z = J[0],
        ee = J[1],
        te = R(),
        ne = te[1],
        re = g(
          function (e) {
            ne(function () {
              (e &&
                Y(function (e) {
                  return e + 1;
                }),
                F(
                  o(
                    "WAWebBizBroadcastProCampaignQueryLoader",
                  ).getProCampaignTableQueryVariables(),
                  { fetchPolicy: "network-only" },
                ));
            });
          },
          [F, ne],
        ),
        oe = g(
          function () {
            return re(!1);
          },
          [re],
        );
      o("useWAWebListener").useListener(
        o("WAWebCmd").Cmd,
        o("WAWebBroadcastConsts").BIZ_BROADCAST_CAMPAIGN_UPDATED_EVENT,
        oe,
      );
      var ae = g(
          function () {
            return re(!0);
          },
          [re],
        ),
        ie = g(
          function () {
            (ee(function (e) {
              return e + 1;
            }),
              U({}, { fetchPolicy: "network-only" }));
          },
          [U],
        ),
        le = g(
          function (e, t, n) {
            e === q && G({ queryRef: e, retryKey: t, subscriberPoolState: n });
          },
          [q],
        ),
        se = g(
          function (e, t) {
            e === q &&
              G({
                queryRef: e,
                retryKey: t,
                subscriberPoolState: { status: "error" },
              });
          },
          [q],
        ),
        ue = g(function (e) {
          (o("WALogger")
            .ERROR(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "Failed to read BB Pro audience state",
                ])),
            )
            .catching(e)
            .sendLogs("bb-pro-home-audience-state-read-failed"),
            K("unavailable"));
        }, []),
        ce = b(
          function () {
            return A == null
              ? null
              : { errorBoundaryResetKey: X, onRetry: ae, queryRef: A };
          },
          [X, A, ae],
        ),
        de = {
          entryPoint: s,
          initialTab: y,
          onClose: C,
          onProCampaignsRefresh: oe,
          onRefreshProAudiences: B,
          openBroadcastSettings: E,
          openCustomerBasePanel: T,
          openDataSharingPanel: x,
          openContactImport: I,
          openComposer: k,
          proAccountPerformanceCard:
            A == null || i == null
              ? null
              : r("WAWebBizBroadcastProAccountPerformance.react"),
          proAudienceTable: a,
          proAudienceTableEmptyState: j,
          proBroadcastTable: A == null ? null : w,
          proTopBroadcastsCard:
            A == null || i == null
              ? null
              : o("WAWebBizBroadcastProTopBroadcasts.react")
                  .WAWebBizBroadcastProTopBroadcasts,
        },
        me = function (t, n, r) {
          return m.jsx(
            M,
            babelHelpers.extends({}, de, {
              isSubscriberPoolRefreshing: t,
              onRetrySubscriberPool: ie,
              queryRef: A,
              subscriberPoolRetryKey: n,
              subscriberPoolState: r,
            }),
          );
        },
        pe = H != null && H.queryRef === q,
        _e = (t = H == null ? void 0 : H.retryKey) != null ? t : 0,
        fe = m.jsxs(L.Provider, {
          value: ce,
          children: [
            q != null && !pe
              ? m.jsx(
                  o("WAWebErrorBoundary.react").ErrorBoundary,
                  {
                    fallback: o("WAWebNullFunc").returnNull,
                    name: "biz-broadcast-pro-home-subscriber-pool",
                    onError: function () {
                      return se(q, Z);
                    },
                    children: m.jsx(_, {
                      fallback: null,
                      children: m.jsx(P, {
                        onResolve: le,
                        queryRef: q,
                        retryKey: Z,
                      }),
                    }),
                  },
                  Z,
                )
              : null,
            m.jsx(o("WAWebErrorBoundary.react").ErrorBoundary, {
              fallback: o("WAWebNullFunc").returnNull,
              name: "biz-broadcast-pro-home-audience-state",
              onError: ue,
              children: m.jsx(_, {
                fallback: null,
                children: m.jsx(D, { onResolve: K, queryRef: p }),
              }),
            }),
            me(
              q != null && !pe,
              _e,
              (n = H == null ? void 0 : H.subscriberPoolState) != null
                ? n
                : null,
            ),
          ],
        });
      return i == null
        ? fe
        : m.jsx(
            o("WAWebBizBroadcastProAccountInsightsProvider.react")
              .WAWebBizBroadcastProAccountInsightsProvider,
            {
              initialQueryRef: i.totals,
              search: i.search,
              topBroadcastsQueryRef: i.topBroadcasts,
              children: fe,
            },
          );
    }
    T.displayName = T.name + " [from " + i.id + "]";
    function D(e) {
      var t = e.onResolve,
        n = e.queryRef;
      return m.jsx(
        o("WAWebBizBroadcastProAudienceTableQuery")
          .WAWebBizBroadcastProAudienceTableQueryNullableReader,
        {
          queryRef: n,
          children: function (n) {
            return m.jsx(x, { emptyState: $(n), onResolve: t });
          },
        },
      );
    }
    D.displayName = D.name + " [from " + i.id + "]";
    function x(e) {
      var t = e.emptyState,
        n = e.onResolve;
      y(
        function () {
          n(t);
        },
        [t, n],
      );
      var o = g(
        function () {
          return n("unavailable");
        },
        [n],
      );
      return (r("useWAWebOnUnmount")(o), null);
    }
    x.displayName = x.name + " [from " + i.id + "]";
    function $(e) {
      return e == null ? "unavailable" : e.length === 0 ? "empty" : "non_empty";
    }
    function P(e) {
      var t = e.onResolve,
        n = e.queryRef,
        r = e.retryKey;
      return m.jsx(
        o("WAWebBizBroadcastProSubscriberPoolStateQuery")
          .WAWebBizBroadcastProSubscriberPoolStateQueryReader,
        {
          queryRef: n,
          children: function (o) {
            return m.jsx(N, {
              onResolve: t,
              queryRef: n,
              retryKey: r,
              subscriberPoolState: o,
            });
          },
        },
      );
    }
    P.displayName = P.name + " [from " + i.id + "]";
    function N(e) {
      var t = e.onResolve,
        n = e.queryRef,
        r = e.retryKey,
        o = e.subscriberPoolState;
      return (
        y(
          function () {
            t(n, r, o);
          },
          [t, n, r, o],
        ),
        null
      );
    }
    N.displayName = N.name + " [from " + i.id + "]";
    function M(e) {
      var t = e.entryPoint,
        n = e.initialTab,
        a = e.isSubscriberPoolRefreshing,
        i = e.onClose,
        l = e.onProCampaignsRefresh,
        s = e.onRefreshProAudiences,
        u = e.onRetrySubscriberPool,
        c = e.openBroadcastSettings,
        d = e.openComposer,
        p = e.openContactImport,
        _ = e.openCustomerBasePanel,
        f = e.openDataSharingPanel,
        g = e.proAccountPerformanceCard,
        h = e.proAudienceTable,
        y = e.proAudienceTableEmptyState,
        C = e.proBroadcastTable,
        b = e.proTopBroadcastsCard,
        v = e.queryRef,
        R = e.subscriberPoolRetryKey,
        L = e.subscriberPoolState,
        E = S(null),
        k = E[0],
        I = E[1],
        T = r("useWAWebBizBroadcastProSubscriberPoolSetup")({
          isRefreshing: a,
          onRetry: u,
          retryKey: R,
          subscriberPoolState: L,
        }),
        D = T.setupCard,
        x = T.subscriberPoolID,
        $ = {
          entryPoint: t,
          initialTab: n,
          onClose: i,
          onProCampaignsRefresh: l,
          onRefreshProAudiences: s,
          openBroadcastSettings: c,
          openCustomerBasePanel: _,
          openDataSharingPanel: f,
          openContactImport: p,
          openComposer: d,
          proAccountPerformanceCard: g,
          proAudienceManagementConfig: {
            subscriberPoolID: x,
            subscriberPoolSetupCard: D,
          },
          proAudienceTable: h,
          proAudienceTableEmptyState: y,
          proBroadcastTable: C,
          proTopBroadcastsCard: b,
        };
      return v == null || v === k
        ? m.jsx(
            o("WAWebBusinessBroadcastProHomeFlowBoundary")
              .WAWebBusinessBroadcastProHomeFlowBoundary,
            babelHelpers.extends({}, $, { proHomeQueryRef: null }),
          )
        : m.jsx(o("WAWebErrorBoundary.react").ErrorBoundary, {
            fallback: o("WAWebNullFunc").returnNull,
            name: "biz-broadcast-pro-home-query",
            onError: function () {
              (v.variables.includeIssues &&
                o(
                  "WAWebBusinessBroadcastUserJourneyLogger",
                ).BusinessBroadcastUserJourneyLogger.logCampaignIssue(
                  o("WAWebBBCampaignIssueLogs").campaignIssuesLoadFailed,
                  "table",
                ),
                I(v));
            },
            children: m.jsx(
              o("WAWebBizBroadcastProCampaignTableQuery")
                .WAWebBizBroadcastProHomeQueryReader,
              babelHelpers.extends({}, $, { queryRef: v }),
            ),
          });
    }
    M.displayName = M.name + " [from " + i.id + "]";
    var w = function (t) {
      var e = r("nullthrows")(h(L), "Expected a BB Pro Home query context");
      return m.jsx(
        r("WAWebBizBroadcastProHomeBroadcastTable.react"),
        babelHelpers.extends({}, t, {
          errorBoundaryResetKey: e.errorBoundaryResetKey,
          onRetry: e.onRetry,
          queryRef: e.queryRef,
        }),
      );
    };
    function A(e) {
      var t = o("WATimeUtils").unixTimeMs(),
        n = o("CometRelay").loadQuery(
          e,
          o("WAWebBizBroadcastProAccountInsightsQuery").accountInsightsQuery,
          babelHelpers.extends(
            {},
            o(
              "WAWebBizBroadcastProAccountInsightsWindow",
            ).getAccountInsightsWindow(
              o("WAWebBizBroadcastProAccountInsightsWindow")
                .DEFAULT_ACCOUNT_INSIGHTS_WINDOW_DAYS,
              t,
            ),
          ),
          { fetchPolicy: "network-only" },
        );
      try {
        var r = o("CometRelay").loadQuery(
            e,
            o("WAWebBizBroadcastProTopBroadcasts.react").topBroadcastsQuery,
            babelHelpers.extends(
              {},
              o(
                "WAWebBizBroadcastProAccountInsightsWindow",
              ).getAccountInsightsWindow(
                o("WAWebBizBroadcastProAccountInsightsWindow")
                  .TOP_BROADCASTS_WINDOW_DAYS,
                t,
              ),
            ),
            { fetchPolicy: "network-only" },
          ),
          a = o(
            "WAWebBizBroadcastProAccountInsightsSearch",
          ).createAccountInsightsSearch(e);
        return (a.observe(n), { search: a, topBroadcasts: r, totals: n });
      } catch (e) {
        throw (n.dispose(), e);
      }
    }
    function F(e) {
      return function (n) {
        return m.jsx(
          r("WAWebBizBroadcastProHomeAudienceTable.react"),
          babelHelpers.extends({}, n, { queryRef: e }),
        );
      };
    }
    function O() {
      o("WAWebToastManager").ToastManager.open(
        m.jsx(o("WAWebToast.react").Toast, {
          msg: o(
            "WAWebBizBroadcastsHomeStrings",
          ).getBroadcastProLoadFailedInlineMessage(),
        }),
      );
    }
    function B() {
      o("WAWebDrawerManager").DrawerManager.closeDrawerFullscreen();
    }
    ((l.openBusinessBroadcastProHomeFlow = E),
      (l.WAWebPrepareBusinessBroadcastProHomeFlow = k));
  },
  98,
);
