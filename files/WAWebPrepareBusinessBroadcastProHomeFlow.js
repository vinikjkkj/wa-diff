__d(
  "WAWebPrepareBusinessBroadcastProHomeFlow",
  [
    "CometRelay",
    "WALogger",
    "WATimeUtils",
    "WAWebBizBroadcastProAccountInsightsProvider.react",
    "WAWebBizBroadcastProAccountInsightsQuery",
    "WAWebBizBroadcastProAccountInsightsSearch",
    "WAWebBizBroadcastProAccountInsightsWindow",
    "WAWebBizBroadcastProAccountPerformance.react",
    "WAWebBizBroadcastProAudienceQueryLoader",
    "WAWebBizBroadcastProAudienceTableQuery",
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
      d = c || (c = o("react")),
      m = c,
      p = m.Suspense,
      _ = m.createContext,
      f = m.useCallback,
      g = m.useContext,
      h = m.useEffect,
      y = m.useLayoutEffect,
      C = m.useMemo,
      b = m.useRef,
      v = m.useState,
      S = m.useTransition,
      R = _(null);
    function L(e, t) {
      o("WAWebDrawerManager").DrawerManager.openDrawerFullscreen(
        d.jsx(E, { entryPoint: e, onClose: O }),
        t,
      );
    }
    function E(t) {
      var n = t.entryPoint,
        a = t.initialTab,
        i = t.onClose,
        l = t.openBroadcastSettings,
        s = t.openComposer,
        u = t.openContactImport,
        c = t.openCustomerBasePanel,
        m = t.openDataSharingPanel;
      y(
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
      var _ = r("useWAWebAsync")(
          async function (t) {
            try {
              var d = await k(
                n,
                a,
                i,
                c === !0,
                m === !0,
                l === !0,
                u === !0,
                s === !0,
              );
              return (t.aborted && d.dispose(), d);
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
                  F()),
                n
              );
            }
          },
          [n, a, i, l, c, m, u, s],
        ),
        f = _.value;
      h(
        function () {
          if (f != null) return f.dispose;
        },
        [f],
      );
      var g = d.jsx(r("WAWebLoadingDrawer.react"), {
        error: !1,
        testid: "business-broadcast-pro-home-loading-drawer",
      });
      return f == null ? g : d.jsx(p, { fallback: g, children: f.content });
    }
    E.displayName = E.name + " [from " + i.id + "]";
    async function k(e, t, n, a, i, l, s, u) {
      var c;
      (c = o(
        "WAWebBusinessBroadcastHomeQPLLogger",
      )).BusinessBroadcastHomeQPLLogger.pointOnce(
        c.BusinessBroadcastHomeQPLPoints.PRO_RELAY_ENVIRONMENT_FETCH_START,
      );
      var m = await r("WAWebBizBroadcastProRelayEnvironment")();
      (c.BusinessBroadcastHomeQPLLogger.pointOnce(
        c.BusinessBroadcastHomeQPLPoints.PRO_RELAY_ENVIRONMENT_FETCH_END,
      ),
        c.BusinessBroadcastHomeQPLLogger.pointOnce(
          c.BusinessBroadcastHomeQPLPoints.CAMPAIGNS_FETCH_START,
        ));
      var p = o(
          "WAWebBizBroadcastProCampaignQueryLoader",
        ).preloadProCampaignQuery(m),
        _;
      try {
        _ = o(
          "WAWebBizBroadcastProAudienceQueryLoader",
        ).preloadProAudienceQuery(m);
      } catch (e) {
        throw (p.dispose(), e);
      }
      var f;
      try {
        f = o(
          "WAWebBizBroadcastProSubscriberPoolStateQuery",
        ).preloadSubscriberPoolStateQuery(m);
      } catch (e) {
        throw (p.dispose(), _.dispose(), e);
      }
      var g = null,
        h = !1,
        y = function () {
          if (!h) {
            var e, t, n;
            ((h = !0),
              p.dispose(),
              _.dispose(),
              f.dispose(),
              (e = g) == null || e.search.dispose(),
              (t = g) == null || t.totals.dispose(),
              (n = g) == null || n.topBroadcasts.dispose());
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
          (g = w(m));
      } catch (e) {
        throw (y(), e);
      }
      var C = A(_);
      return {
        content: d.jsx(o("CometRelay").RelayEnvironmentProvider, {
          environment: m,
          children: d.jsx(I, {
            ProAudienceTable: C,
            accountInsightsQueryRefs: g,
            dispose: y,
            entryPoint: e,
            environment: m,
            initialAudienceQueryRef: _,
            initialQueryRef: p,
            initialSubscriberPoolQueryRef: f,
            initialTab: t,
            onClose: n,
            openBroadcastSettings: l,
            openCustomerBasePanel: a,
            openDataSharingPanel: i,
            openContactImport: s,
            openComposer: u,
          }),
        }),
        dispose: y,
      };
    }
    function I(e) {
      var t,
        n,
        a = e.ProAudienceTable,
        i = e.accountInsightsQueryRefs,
        l = e.dispose,
        c = e.entryPoint,
        m = e.environment,
        _ = e.initialAudienceQueryRef,
        g = e.initialQueryRef,
        h = e.initialSubscriberPoolQueryRef,
        y = e.initialTab,
        L = e.onClose,
        E = e.openBroadcastSettings,
        k = e.openComposer,
        I = e.openContactImport,
        D = e.openCustomerBasePanel,
        x = e.openDataSharingPanel,
        P = b(new Map());
      r("useWAWebOnUnmount")(function () {
        (P.current.forEach(function (e) {
          e.unsubscribe();
        }),
          P.current.clear(),
          l());
      });
      var w = r("useWAWebStableCallback")(function (e) {
        var t = P.current.get(e);
        t == null || t.unsubscribe();
        var n,
          a = function () {
            n != null && P.current.get(e) === n && P.current.delete(e);
          };
        o("WAWebBizBroadcastProCampaignStatusRefreshQuery")
          .fetchProCampaignStatusRefresh(m, e)
          .subscribe({
            complete: a,
            error: function (t) {
              (a(),
                o("WALogger")
                  .ERROR(
                    s ||
                      (s = babelHelpers.taggedTemplateLiteralLoose([
                        "Failed to refresh BB Pro campaign",
                      ])),
                  )
                  .catching(r("getErrorSafe")(t))
                  .sendLogs("bb-pro-campaign-refresh-failed"));
            },
            start: function (r) {
              ((n = r), P.current.set(e, r));
            },
            unsubscribe: a,
          });
      });
      o("useWAWebListener").useListener(
        o("WAWebCmd").Cmd,
        "biz_broadcast_pro_campaign_invalidated",
        w,
      );
      var A = f(
          function () {
            return o(
              "WAWebBizBroadcastProAudienceQueryLoader",
            ).refreshProAudienceQuery(m);
          },
          [m],
        ),
        F = o("CometRelay").useQueryLoader(
          o("WAWebBizBroadcastProCampaignTableQuery").proCampaignTableQuery,
          g,
        ),
        O = F[0],
        B = F[1],
        W = o("CometRelay").useQueryLoader(
          o("WAWebBizBroadcastProSubscriberPoolStateQuery")
            .subscriberPoolStateQuery,
          h,
        ),
        q = W[0],
        U = W[1],
        V = v(null),
        H = V[0],
        G = V[1],
        z = v("unavailable"),
        j = z[0],
        K = z[1],
        Q = v(0),
        X = Q[0],
        Y = Q[1],
        J = v(0),
        Z = J[0],
        ee = J[1],
        te = S(),
        ne = te[1],
        re = f(
          function (e) {
            ne(function () {
              (e &&
                Y(function (e) {
                  return e + 1;
                }),
                B(
                  {
                    after: null,
                    first: o("WAWebBizBroadcastProCampaignQueryLoader")
                      .PRO_CAMPAIGN_QUERY_PAGE_SIZE,
                  },
                  { fetchPolicy: "network-only" },
                ));
            });
          },
          [B, ne],
        ),
        oe = f(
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
      var ae = f(
          function () {
            return re(!0);
          },
          [re],
        ),
        ie = f(
          function () {
            (ee(function (e) {
              return e + 1;
            }),
              U({}, { fetchPolicy: "network-only" }));
          },
          [U],
        ),
        le = f(
          function (e, t, n) {
            e === q && G({ queryRef: e, retryKey: t, subscriberPoolState: n });
          },
          [q],
        ),
        se = f(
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
        ue = f(function (e) {
          (o("WALogger")
            .ERROR(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "Failed to read BB Pro audience state",
                ])),
            )
            .catching(e)
            .sendLogs("bb-pro-home-audience-state-read-failed"),
            K("unavailable"));
        }, []),
        ce = C(
          function () {
            return O == null
              ? null
              : { errorBoundaryResetKey: X, onRetry: ae, queryRef: O };
          },
          [X, O, ae],
        ),
        de = {
          entryPoint: c,
          initialTab: y,
          onClose: L,
          onProCampaignsRefresh: oe,
          onRefreshProAudiences: A,
          openBroadcastSettings: E,
          openCustomerBasePanel: D,
          openDataSharingPanel: x,
          openContactImport: I,
          openComposer: k,
          proAccountPerformanceCard:
            O == null || i == null
              ? null
              : r("WAWebBizBroadcastProAccountPerformance.react"),
          proAudienceTable: a,
          proAudienceTableEmptyState: j,
          proBroadcastTable: O == null ? null : M,
          proTopBroadcastsCard:
            O == null || i == null
              ? null
              : o("WAWebBizBroadcastProTopBroadcasts.react")
                  .WAWebBizBroadcastProTopBroadcasts,
        },
        me = function (t, n, r) {
          return d.jsx(
            N,
            babelHelpers.extends({}, de, {
              isSubscriberPoolRefreshing: t,
              onRetrySubscriberPool: ie,
              queryRef: O,
              subscriberPoolRetryKey: n,
              subscriberPoolState: r,
            }),
          );
        },
        pe = H != null && H.queryRef === q,
        _e = (t = H == null ? void 0 : H.retryKey) != null ? t : 0,
        fe = d.jsxs(R.Provider, {
          value: ce,
          children: [
            q != null && !pe
              ? d.jsx(
                  o("WAWebErrorBoundary.react").ErrorBoundary,
                  {
                    fallback: o("WAWebNullFunc").returnNull,
                    name: "biz-broadcast-pro-home-subscriber-pool",
                    onError: function () {
                      return se(q, Z);
                    },
                    children: d.jsx(p, {
                      fallback: null,
                      children: d.jsx($, {
                        onResolve: le,
                        queryRef: q,
                        retryKey: Z,
                      }),
                    }),
                  },
                  Z,
                )
              : null,
            d.jsx(o("WAWebErrorBoundary.react").ErrorBoundary, {
              fallback: o("WAWebNullFunc").returnNull,
              name: "biz-broadcast-pro-home-audience-state",
              onError: ue,
              children: d.jsx(p, {
                fallback: null,
                children: d.jsx(T, { onResolve: K, queryRef: _ }),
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
        : d.jsx(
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
    I.displayName = I.name + " [from " + i.id + "]";
    function T(e) {
      var t = e.onResolve,
        n = e.queryRef;
      return d.jsx(
        o("WAWebBizBroadcastProAudienceTableQuery")
          .WAWebBizBroadcastProAudienceTableQueryNullableReader,
        {
          queryRef: n,
          children: function (n) {
            return d.jsx(D, { emptyState: x(n), onResolve: t });
          },
        },
      );
    }
    T.displayName = T.name + " [from " + i.id + "]";
    function D(e) {
      var t = e.emptyState,
        n = e.onResolve;
      h(
        function () {
          n(t);
        },
        [t, n],
      );
      var o = f(
        function () {
          return n("unavailable");
        },
        [n],
      );
      return (r("useWAWebOnUnmount")(o), null);
    }
    D.displayName = D.name + " [from " + i.id + "]";
    function x(e) {
      return e == null ? "unavailable" : e.length === 0 ? "empty" : "non_empty";
    }
    function $(e) {
      var t = e.onResolve,
        n = e.queryRef,
        r = e.retryKey;
      return d.jsx(
        o("WAWebBizBroadcastProSubscriberPoolStateQuery")
          .WAWebBizBroadcastProSubscriberPoolStateQueryReader,
        {
          queryRef: n,
          children: function (o) {
            return d.jsx(P, {
              onResolve: t,
              queryRef: n,
              retryKey: r,
              subscriberPoolState: o,
            });
          },
        },
      );
    }
    $.displayName = $.name + " [from " + i.id + "]";
    function P(e) {
      var t = e.onResolve,
        n = e.queryRef,
        r = e.retryKey,
        o = e.subscriberPoolState;
      return (
        h(
          function () {
            t(n, r, o);
          },
          [t, n, r, o],
        ),
        null
      );
    }
    P.displayName = P.name + " [from " + i.id + "]";
    function N(e) {
      var t = e.entryPoint,
        n = e.initialTab,
        a = e.isSubscriberPoolRefreshing,
        i = e.onClose,
        l = e.onProCampaignsRefresh,
        s = e.onRefreshProAudiences,
        u = e.onRetrySubscriberPool,
        c = e.openBroadcastSettings,
        m = e.openComposer,
        p = e.openContactImport,
        _ = e.openCustomerBasePanel,
        f = e.openDataSharingPanel,
        g = e.proAccountPerformanceCard,
        h = e.proAudienceTable,
        y = e.proAudienceTableEmptyState,
        C = e.proBroadcastTable,
        b = e.proTopBroadcastsCard,
        S = e.queryRef,
        R = e.subscriberPoolRetryKey,
        L = e.subscriberPoolState,
        E = v(null),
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
          openComposer: m,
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
      return S == null || S === k
        ? d.jsx(
            o("WAWebBusinessBroadcastProHomeFlowBoundary")
              .WAWebBusinessBroadcastProHomeFlowBoundary,
            babelHelpers.extends({}, $, { proHomeQueryRef: null }),
          )
        : d.jsx(o("WAWebErrorBoundary.react").ErrorBoundary, {
            fallback: o("WAWebNullFunc").returnNull,
            name: "biz-broadcast-pro-home-query",
            onError: function () {
              return I(S);
            },
            children: d.jsx(
              o("WAWebBizBroadcastProCampaignTableQuery")
                .WAWebBizBroadcastProHomeQueryReader,
              babelHelpers.extends({}, $, { queryRef: S }),
            ),
          });
    }
    N.displayName = N.name + " [from " + i.id + "]";
    var M = function (t) {
      var e = r("nullthrows")(g(R), "Expected a BB Pro Home query context");
      return d.jsx(
        r("WAWebBizBroadcastProHomeBroadcastTable.react"),
        babelHelpers.extends({}, t, {
          errorBoundaryResetKey: e.errorBoundaryResetKey,
          onRetry: e.onRetry,
          queryRef: e.queryRef,
        }),
      );
    };
    function w(e) {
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
    function A(e) {
      return function (n) {
        return d.jsx(
          r("WAWebBizBroadcastProHomeAudienceTable.react"),
          babelHelpers.extends({}, n, { queryRef: e }),
        );
      };
    }
    function F() {
      o("WAWebToastManager").ToastManager.open(
        d.jsx(o("WAWebToast.react").Toast, {
          msg: o(
            "WAWebBizBroadcastsHomeStrings",
          ).getBroadcastProLoadFailedInlineMessage(),
        }),
      );
    }
    function O() {
      o("WAWebDrawerManager").DrawerManager.closeDrawerFullscreen();
    }
    ((l.openBusinessBroadcastProHomeFlow = L),
      (l.WAWebPrepareBusinessBroadcastProHomeFlow = E));
  },
  98,
);
