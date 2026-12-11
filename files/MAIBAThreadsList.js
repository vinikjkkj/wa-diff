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
        T = t.onSelectThread,
        D = _(
          o("MAIBAHostConversationTimingContext")
            .MAIBAHostConversationTimingContext,
        ),
        x = o("MAIBAL4AdAccountContext").useMAIBAL4AdAccountContext(),
        $ = x.selectedAdAccount,
        P = o(
          "MAIBARecommendationInboxRefresh",
        ).useMAIBARecommendationInboxRefreshKey(),
        N = g(function () {
          return Date.now();
        }),
        M = N[0],
        w = o("RelayHooks").useLazyLoadQuery(
          e !== void 0 ? e : (e = n("MAIBAThreadsList_Query.graphql")),
          {
            additionalEntryPoint: C,
            count: o("MAIBAThreadsInboxConstants").INBOX_FETCH_SIZE,
            currentAdAccountID: $.id,
            entryPoint: b,
            includeAdditionalEntryPoint: C != null,
            includeRecommendations: S,
            recommendationAdAccountID: $.id,
          },
          S && P > 0
            ? { fetchKey: P, fetchPolicy: "store-and-network" }
            : { fetchPolicy: "store-or-network" },
        ),
        A = o("RelayHooks").usePaginationFragment(
          u !== void 0 ? u : (u = n("MAIBAThreadsListNew_fragment.graphql")),
          w,
        ),
        F = A.data,
        O = A.hasNext,
        B = A.isLoadingNext,
        W = A.loadNext,
        q = A.refetch,
        U = C != null,
        V = o("RelayHooks").usePaginationFragment(
          c !== void 0
            ? c
            : (c = n("MAIBAThreadsList_additionalEntryPointThreads.graphql")),
          w.additionalEntryPointThreads,
        ),
        H = V.data,
        G = V.hasNext,
        z = V.isLoadingNext,
        j = V.loadNext,
        K = V.refetch,
        Q = []
          .concat(
            (a =
              F == null ||
              (i = F.maiba_viewer) == null ||
              (i = i.maiba_thread_list) == null
                ? void 0
                : i.edges) != null
              ? a
              : [],
            (l =
              H == null ||
              (d = H.maiba_viewer) == null ||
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
        X = o("MAIBARecommendationInbox").useMAIBARecommendationInboxData(w),
        Y = S ? X : [],
        J = Y.some(function (e) {
          return e.read_time == null;
        });
      f(
        function () {
          I == null || I(J);
        },
        [J, I],
      );
      var Z = o(
          "MAIBAInFlightMessageHandler",
        ).useMAIBAInFlightConversationIds(),
        ee = o("RelayHooks").useRelayEnvironment(),
        te = $.id,
        ne = Q.map(function (e) {
          return e.external_conversation_id;
        }).join(" ");
      f(
        function () {
          var e = ne === "" ? new Set() : new Set(ne.split(" "));
          for (var t of Z)
            e.has(t) ||
              o(
                "MAIBAConversationStoreUpdaters",
              ).ensureNewConversationInThreadListOnSend(ee, {
                adAccountId: te,
                conversationId: t,
              });
        },
        [te, ee, Z, ne],
      );
      var re = h(),
        oe = re[0],
        ae = re[1],
        ie = function () {
          oe ||
            ae(function () {
              (q(
                { count: o("MAIBAThreadsInboxConstants").INBOX_FETCH_SIZE },
                { fetchPolicy: "network-only" },
              ),
                U &&
                  K(
                    { count: o("MAIBAThreadsInboxConstants").INBOX_FETCH_SIZE },
                    { fetchPolicy: "network-only" },
                  ));
            });
        },
        le = O || (U && G),
        se = B || (U && z),
        ue = function (t) {
          var e = [];
          return (
            O && !B && e.push(W(t)),
            U && G && !z && e.push(j(t)),
            {
              dispose: function () {
                e.forEach(function (e) {
                  return e.dispose();
                });
              },
            }
          );
        },
        ce = function (t) {
          return Q.filter(function (e) {
            return e.thread_status === t;
          });
        },
        de = o("MAIBARecommendationInbox").withoutRecommendationThreads(
          ce("ACTIVE"),
          Y,
        ),
        me = ce("PINNED"),
        pe = ce("ARCHIVED"),
        _e = []
          .concat(
            de.map(y),
            Y.map(function (e) {
              return {
                kind: "recommendation",
                notification: e,
                thread_ts: e.creation_time == null ? M : e.creation_time * 1e3,
              };
            }),
          )
          .sort(function (e, t) {
            return t.thread_ts - e.thread_ts;
          }),
        fe = o("MAIBAThreadsTimeframeUtils").groupThreadsByTimeframe(_e),
        ge = fe.last30DaysThreads,
        he = fe.monthThreads,
        ye = fe.thisWeekThreads,
        Ce = fe.todayThreads,
        be = fe.yearThreads,
        ve = function (t) {
          return (
            (E ||
              t.is_handover_active === !0 ||
              r("AdsAIEntrypointEnum").cast(t.entry_point) ===
                "MAIBA_ASYNC_TASK") &&
            t.is_unread === !0
          );
        },
        Se = function (t) {
          return t.some(function (e) {
            return e.kind === "recommendation"
              ? e.notification.read_time == null
              : ve(e.thread);
          });
        },
        Re = _e.length === 0 && me.length === 0,
        Le = [
          [
            {
              dataTestId: "maiba-pinned-threads-section",
              hasUnread: me.some(ve),
              items: me.map(y),
              title: s._(/*BTDS*/ ""),
            },
          ],
          [
            {
              dataTestId: "maiba-today-threads-section",
              hasUnread: Se(Ce),
              items: Ce,
              title: s._(/*BTDS*/ ""),
            },
            {
              dataTestId: "maiba-this-week-threads-section",
              hasUnread: Se(ye),
              items: ye,
              title: s._(/*BTDS*/ ""),
            },
            {
              dataTestId: "maiba-last-30-days-threads-section",
              hasUnread: Se(ge),
              items: ge,
              title: s._(/*BTDS*/ ""),
            },
          ].concat(
            Array.from(he.entries()).map(function (e) {
              var t = e[0],
                n = e[1];
              return {
                dataTestId:
                  "maiba-" + String(t).toLowerCase() + "-threads-section",
                hasUnread: Se(n),
                items: n,
                title: t,
              };
            }),
            Array.from(be.entries()).map(function (e) {
              var t = e[0],
                n = e[1];
              return {
                dataTestId: "maiba-" + t + "-threads-section",
                hasUnread: Se(n),
                items: n,
                title: String(t),
              };
            }),
          ),
          [
            {
              dataTestId: "maiba-archived-threads-section",
              hasUnread: pe.some(ve),
              items: pe.map(y),
              title: s._(/*BTDS*/ ""),
            },
          ],
        ];
      return m.jsx(r("MAIBAThreadsBaseSectionList.react"), {
        "data-testid": void 0,
        groupedSections: Le,
        hasMore: le && !R,
        header: Re
          ? m.jsx(r("MAIBAThreadsListEmptyState.react"), {
              isImageHidden: pe.length > 0,
            })
          : null,
        isLoading: se,
        isRefreshing: oe,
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
        loadMore: U ? ue : W,
        onRefresh: ie,
        renderItem: function (t) {
          if (t.kind === "recommendation")
            return m.jsx(r("MAIBARecommendationThreadListItem.react"), {
              entryPoint: b,
              isActive: p === t.notification.conversation_id,
              notification: t.notification,
              onOpenNewThread: k,
            });
          var e = t.thread;
          return m.jsx(r("MAIBAThreadListItem.react"), {
            isActive: p === e.external_conversation_id,
            isUnread: ve(e),
            maibaThreadItem: e,
            onOpenNewThread: k,
            onSelect: function () {
              (p !== e.external_conversation_id &&
                (D == null ||
                  D.onSelected == null ||
                  D.onSelected(e.external_conversation_id)),
                T(e));
            },
          });
        },
      });
    }
    ((C.displayName = C.name + " [from " + i.id + "]"), (l.default = C));
  },
  226,
);
