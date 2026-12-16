__d(
  "MAIBAThreadsList",
  [
    "fbt",
    "AdsAIEntrypointEnum",
    "MAIBAConversationStoreUpdaters",
    "MAIBAHostConversationTimingContext",
    "MAIBAInFlightMessageHandler",
    "MAIBAL4AdAccountContext",
    "MAIBARecommendationInbox",
    "MAIBARecommendationInboxRefresh",
    "MAIBARecommendationThreadListItem.react",
    "MAIBAThreadListItem.react",
    "MAIBAThreadsBaseSectionList.react",
    "MAIBAThreadsInboxConstants",
    "MAIBAThreadsListEmptyState.react",
    "MAIBAThreadsListNew_fragment.graphql",
    "MAIBAThreadsList_Query.graphql",
    "MAIBAThreadsList_additionalEntryPointThreads.graphql",
    "MAIBAThreadsTimeframeUtils",
    "RelayHooks",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u,
      c,
      d,
      m = d || (d = o("react")),
      p = d,
      _ = p.useContext,
      f = p.useEffect,
      g = p.useState,
      h = p.useTransition;
    function y(e) {
      return { kind: "thread", thread: e, thread_ts: e.thread_ts };
    }
    function C(t) {
      var a,
        i,
        l,
        d,
        p = t.activeThreadId,
        C = t.additionalEntryPoint,
        b = t.entryPoint,
        v = t.includeRecommendationInbox,
        S = v === void 0 ? !1 : v,
        R = t.isInfiniteScrollDisabled,
        L = t.isUnreadIndicatorEnabled,
        E = L === void 0 ? !1 : L,
        k = t.onOpenNewThread,
        I = t.onRecommendationUnreadChange,
        T = t.onSelectRecommendation,
        D = t.onSelectThread,
        x = _(
          o("MAIBAHostConversationTimingContext")
            .MAIBAHostConversationTimingContext,
        ),
        $ = o("MAIBAL4AdAccountContext").useMAIBAL4AdAccountContext(),
        P = $.selectedAdAccount,
        N = o(
          "MAIBARecommendationInboxRefresh",
        ).useMAIBARecommendationInboxRefreshKey(),
        M = g(function () {
          return Date.now();
        }),
        w = M[0],
        A = o("RelayHooks").useLazyLoadQuery(
          e !== void 0 ? e : (e = n("MAIBAThreadsList_Query.graphql")),
          {
            additionalEntryPoint: C,
            count: o("MAIBAThreadsInboxConstants").INBOX_FETCH_SIZE,
            currentAdAccountID: P.id,
            entryPoint: b,
            includeAdditionalEntryPoint: C != null,
            includeRecommendations: S,
            recommendationAdAccountID: P.id,
          },
          S && N > 0
            ? { fetchKey: N, fetchPolicy: "store-and-network" }
            : { fetchPolicy: "store-or-network" },
        ),
        F = o("RelayHooks").usePaginationFragment(
          u !== void 0 ? u : (u = n("MAIBAThreadsListNew_fragment.graphql")),
          A,
        ),
        O = F.data,
        B = F.hasNext,
        W = F.isLoadingNext,
        q = F.loadNext,
        U = F.refetch,
        V = C != null,
        H = o("RelayHooks").usePaginationFragment(
          c !== void 0
            ? c
            : (c = n("MAIBAThreadsList_additionalEntryPointThreads.graphql")),
          A.additionalEntryPointThreads,
        ),
        G = H.data,
        z = H.hasNext,
        j = H.isLoadingNext,
        K = H.loadNext,
        Q = H.refetch,
        X = []
          .concat(
            (a =
              O == null ||
              (i = O.maiba_viewer) == null ||
              (i = i.maiba_thread_list) == null
                ? void 0
                : i.edges) != null
              ? a
              : [],
            (l =
              G == null ||
              (d = G.maiba_viewer) == null ||
              (d = d.additional_entry_point_thread_list) == null
                ? void 0
                : d.edges) != null
              ? l
              : [],
          )
          .map(function (e) {
            var t = e.node;
            return t;
          })
          .filter(Boolean)
          .sort(function (e, t) {
            return (
              t.thread_ts - e.thread_ts ||
              +(t.entry_point != null) - +(e.entry_point != null)
            );
          })
          .filter(function (e, t, n) {
            return (
              n.findIndex(function (t) {
                return (
                  t.external_conversation_id === e.external_conversation_id
                );
              }) === t
            );
          }),
        Y = o("MAIBARecommendationInbox").useMAIBARecommendationInboxData(A),
        J = S ? Y : [],
        Z = J.some(function (e) {
          return e.read_time == null;
        });
      f(
        function () {
          I == null || I(Z);
        },
        [Z, I],
      );
      var ee = o(
          "MAIBAInFlightMessageHandler",
        ).useMAIBAInFlightConversationIds(),
        te = o("RelayHooks").useRelayEnvironment(),
        ne = P.id,
        re = X.map(function (e) {
          return e.external_conversation_id;
        }).join(" ");
      f(
        function () {
          var e = re === "" ? new Set() : new Set(re.split(" "));
          for (var t of ee)
            e.has(t) ||
              o(
                "MAIBAConversationStoreUpdaters",
              ).ensureNewConversationInThreadListOnSend(te, {
                adAccountId: ne,
                conversationId: t,
              });
        },
        [ne, te, ee, re],
      );
      var oe = h(),
        ae = oe[0],
        ie = oe[1],
        le = function () {
          ae ||
            ie(function () {
              (U(
                { count: o("MAIBAThreadsInboxConstants").INBOX_FETCH_SIZE },
                { fetchPolicy: "network-only" },
              ),
                V &&
                  Q(
                    { count: o("MAIBAThreadsInboxConstants").INBOX_FETCH_SIZE },
                    { fetchPolicy: "network-only" },
                  ));
            });
        },
        se = B || (V && z),
        ue = W || (V && j),
        ce = function (t) {
          var e = [];
          return (
            B && !W && e.push(q(t)),
            V && z && !j && e.push(K(t)),
            {
              dispose: function () {
                e.forEach(function (e) {
                  return e.dispose();
                });
              },
            }
          );
        },
        de = function (t) {
          return X.filter(function (e) {
            return e.thread_status === t;
          });
        },
        me = o("MAIBARecommendationInbox").withoutRecommendationThreads(
          de("ACTIVE"),
          J,
        ),
        pe = de("PINNED"),
        _e = de("ARCHIVED"),
        fe = []
          .concat(
            me.map(y),
            J.map(function (e) {
              return {
                kind: "recommendation",
                notification: e,
                thread_ts: e.creation_time == null ? w : e.creation_time * 1e3,
              };
            }),
          )
          .sort(function (e, t) {
            return t.thread_ts - e.thread_ts;
          }),
        ge = o("MAIBAThreadsTimeframeUtils").groupThreadsByTimeframe(fe),
        he = ge.last30DaysThreads,
        ye = ge.monthThreads,
        Ce = ge.thisWeekThreads,
        be = ge.todayThreads,
        ve = ge.yearThreads,
        Se = function (t) {
          return (
            (E ||
              t.is_handover_active === !0 ||
              r("AdsAIEntrypointEnum").cast(t.entry_point) ===
                "MAIBA_ASYNC_TASK") &&
            t.is_unread === !0
          );
        },
        Re = function (t) {
          return t.some(function (e) {
            return e.kind === "recommendation"
              ? e.notification.read_time == null
              : Se(e.thread);
          });
        },
        Le = fe.length === 0 && pe.length === 0,
        Ee = [
          [
            {
              dataTestId: "maiba-pinned-threads-section",
              hasUnread: pe.some(Se),
              items: pe.map(y),
              title: s._(/*BTDS*/ ""),
            },
          ],
          [
            {
              dataTestId: "maiba-today-threads-section",
              hasUnread: Re(be),
              items: be,
              title: s._(/*BTDS*/ ""),
            },
            {
              dataTestId: "maiba-this-week-threads-section",
              hasUnread: Re(Ce),
              items: Ce,
              title: s._(/*BTDS*/ ""),
            },
            {
              dataTestId: "maiba-last-30-days-threads-section",
              hasUnread: Re(he),
              items: he,
              title: s._(/*BTDS*/ ""),
            },
          ].concat(
            Array.from(ye.entries()).map(function (e) {
              var t = e[0],
                n = e[1];
              return {
                dataTestId:
                  "maiba-" + String(t).toLowerCase() + "-threads-section",
                hasUnread: Re(n),
                items: n,
                title: t,
              };
            }),
            Array.from(ve.entries()).map(function (e) {
              var t = e[0],
                n = e[1];
              return {
                dataTestId: "maiba-" + t + "-threads-section",
                hasUnread: Re(n),
                items: n,
                title: String(t),
              };
            }),
          ),
          [
            {
              dataTestId: "maiba-archived-threads-section",
              hasUnread: _e.some(Se),
              items: _e.map(y),
              title: s._(/*BTDS*/ ""),
            },
          ],
        ];
      return m.jsx(r("MAIBAThreadsBaseSectionList.react"), {
        "data-testid": void 0,
        groupedSections: Ee,
        hasMore: se && !R,
        header: Le
          ? m.jsx(r("MAIBAThreadsListEmptyState.react"), {
              isImageHidden: _e.length > 0,
            })
          : null,
        isLoading: ue,
        isRefreshing: ae,
        keyExtractor: function (t, n) {
          var e, r;
          return t.kind === "recommendation"
            ? "recommendation:" +
                ((e =
                  (r = t.notification.id) != null
                    ? r
                    : t.notification.toast_id) != null
                  ? e
                  : n)
            : "thread:" + t.thread.external_conversation_id;
        },
        loadMore: V ? ce : q,
        onRefresh: le,
        renderItem: function (t) {
          if (t.kind === "recommendation")
            return m.jsx(r("MAIBARecommendationThreadListItem.react"), {
              entryPoint: b,
              isActive: p === t.notification.conversation_id,
              notification: t.notification,
              onOpenNewThread: k,
              onSelect: T,
            });
          var e = t.thread;
          return m.jsx(r("MAIBAThreadListItem.react"), {
            isActive: p === e.external_conversation_id,
            isUnread: Se(e),
            maibaThreadItem: e,
            onOpenNewThread: k,
            onSelect: function () {
              (p !== e.external_conversation_id &&
                (x == null ||
                  x.onSelected == null ||
                  x.onSelected(e.external_conversation_id)),
                D(e));
            },
          });
        },
      });
    }
    ((C.displayName = C.name + " [from " + i.id + "]"), (l.default = C));
  },
  226,
);
