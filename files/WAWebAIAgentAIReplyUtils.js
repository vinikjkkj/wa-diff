__d(
  "WAWebAIAgentAIReplyUtils",
  [
    "WALogger",
    "WAWebAiAgentAutoReplyControlMutation",
    "WAWebBizAiAgentGating",
    "WAWebBizAiAgentStatusUtils",
    "WAWebBizAiCapiThreadControl",
    "WAWebBizAiHandoffToSuggestions",
    "WAWebBizAiMuteUnmuteErrorDrawer.react",
    "WAWebBizAiReadyToBuyHandoff",
    "WAWebModalManager",
    "WAWebProtobufsE2E.pb",
    "getErrorSafe",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = u || (u = o("react")),
      d = { skipSideEffects: !0 },
      m = 1e3,
      p = "AUTO_ENABLED_SUGGESTED_REPLIES",
      _ = "READY_TO_BUY",
      f = new WeakMap();
    function g(e) {
      return e ===
        o("WAWebProtobufsE2E.pb")
          .Message$CloudAPIThreadControlNotification$CloudAPIThreadControl
          .CONTROL_TAKEN
        ? o("WAWebProtobufsE2E.pb")
            .Message$CloudAPIThreadControlNotification$CloudAPIThreadControl
            .CONTROL_PASSED
        : o("WAWebProtobufsE2E.pb")
            .Message$CloudAPIThreadControlNotification$CloudAPIThreadControl
            .CONTROL_TAKEN;
    }
    function h(e) {
      var t = f.get(e);
      return (
        t == null &&
          ((t = {
            desired: e.capiThreadControl,
            serverConfirmed: e.capiThreadControl,
            watermarkMs: 0,
            inFlight: !1,
            pendingMutations: 0,
          }),
          f.set(e, t)),
        t
      );
    }
    function y(e, t) {
      return (
        (e.pendingMutations += 1),
        t().finally(function () {
          e.pendingMutations = Math.max(0, e.pendingMutations - 1);
        })
      );
    }
    function C(e) {
      var t = h(e),
        n = e.isAiHandoff,
        r = e.aiHandoffStartedAt;
      return (
        t.inFlight
          ? (t.desired = g(t.desired))
          : ((t.serverConfirmed = e.capiThreadControl),
            (t.desired = o("WAWebBizAiAgentStatusUtils").isChatAiEnabled(e)
              ? o("WAWebProtobufsE2E.pb")
                  .Message$CloudAPIThreadControlNotification$CloudAPIThreadControl
                  .CONTROL_PASSED
              : o("WAWebProtobufsE2E.pb")
                  .Message$CloudAPIThreadControlNotification$CloudAPIThreadControl
                  .CONTROL_TAKEN)),
        o("WAWebBizAiCapiThreadControl").setCapiThreadControl(e, t.desired, d),
        t.inFlight
          ? Promise.resolve(!0)
          : ((t.inFlight = !0),
            y(t, function () {
              return b({
                chat: e,
                previousAiHandoffStartedAt: r,
                previousIsAiHandoff: n,
                previousUnreadCount: e.unreadCount,
                state: t,
              });
            }).finally(function () {
              t.inFlight = !1;
            }))
      );
    }
    async function b(t) {
      var n = t.chat,
        a = t.previousAiHandoffStartedAt,
        i = t.previousIsAiHandoff,
        l = t.previousUnreadCount,
        s = t.state;
      if (s.desired === s.serverConfirmed) return !0;
      var u = s.desired,
        m = !1,
        p = null;
      try {
        var _ = await o(
          "WAWebAiAgentAutoReplyControlMutation",
        ).changeAiReplyStatus(
          n.id,
          u ===
            o("WAWebProtobufsE2E.pb")
              .Message$CloudAPIThreadControlNotification$CloudAPIThreadControl
              .CONTROL_TAKEN
            ? "ENABLED"
            : "MUTED",
        );
        ((m = _.isSuccess === !0),
          _.isSuccess === !0 && (p = _.updateTimestampMs));
      } catch (t) {
        o("WALogger")
          .ERROR(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[Maiba] mutateAiReplyStatus failed",
              ])),
          )
          .catching(r("getErrorSafe")(t))
          .sendLogs("maiba-mutate-ai-reply-fail");
      }
      return m
        ? ((s.serverConfirmed = u),
          p != null && (s.watermarkMs = Math.max(s.watermarkMs, p)),
          v(n),
          b({
            chat: n,
            previousAiHandoffStartedAt: a,
            previousIsAiHandoff: i,
            previousUnreadCount: l,
            state: s,
          }))
        : ((s.desired = s.serverConfirmed),
          (n.unreadCount = l),
          (n.isAiHandoff = i),
          (n.aiHandoffStartedAt = a),
          o("WAWebBizAiCapiThreadControl").setCapiThreadControl(
            n,
            s.serverConfirmed,
            d,
          ),
          o("WAWebModalManager").ModalManager.open(
            c.jsx(r("WAWebBizAiMuteUnmuteErrorDrawer.react"), {
              isTurnOn:
                u ===
                o("WAWebProtobufsE2E.pb")
                  .Message$CloudAPIThreadControlNotification$CloudAPIThreadControl
                  .CONTROL_TAKEN,
            }),
          ),
          !1);
    }
    function v(e) {
      o("WAWebBizAiCapiThreadControl")
        .setAiLastHandoffActor(e, "BUSINESS")
        .catch(function (e) {
          o("WALogger")
            .ERROR(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[Maiba] recordBusinessToggle actor write failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("maiba-record-business-toggle-actor-fail");
        });
    }
    function S(e, t) {
      return y(h(e), t);
    }
    function R(e, t, n) {
      var r = h(e);
      (n != null && (r.watermarkMs = Math.max(r.watermarkMs, n)),
        (r.serverConfirmed = t));
    }
    async function L(e) {
      var t = e.chat,
        n = e.options,
        r = e.status,
        a = e.timestampMs,
        i = h(t);
      if (a != null) {
        if (E(a, i.watermarkMs)) return "stale";
        i.watermarkMs = Math.max(i.watermarkMs, a);
      }
      if (i.pendingMutations > 0) return "pending";
      var l = D(t, r, n);
      if (
        ((i.serverConfirmed = r), (i.desired = r), t.capiThreadControl !== r)
      ) {
        var s = x(t, n, l),
          u =
            s == null
              ? o("WAWebBizAiCapiThreadControl").setCapiThreadControl(t, r)
              : o("WAWebBizAiCapiThreadControl").setCapiThreadControl(t, r, s);
        return (k(t, n), I(t, r, n, a), await u, "applied");
      }
      var c = P({
          chat: t,
          suggestedRepliesEnabled:
            n == null ? void 0 : n.suggestedRepliesEnabled,
        }),
        d =
          l != null
            ? o("WAWebBizAiCapiThreadControl").setAiLastHandoffActor(t, l)
            : Promise.resolve();
      return (k(t, n), await Promise.all([c, d]), "applied");
    }
    function E(e, t) {
      return o("WAWebBizAiAgentGating").isCompanionThreadSyncFixEnabled()
        ? Math.floor(e / m) < Math.floor(t / m)
        : e <= t;
    }
    function k(e, t) {
      var n = t == null ? void 0 : t.handoffReason;
      n != null && o("WAWebBizAiReadyToBuyHandoff").recordAiHandoffReason(e, n);
    }
    function I(e, t, n, r) {
      var a;
      t ===
        o("WAWebProtobufsE2E.pb")
          .Message$CloudAPIThreadControlNotification$CloudAPIThreadControl
          .CONTROL_PASSED &&
        !$(n) &&
        (n == null ? void 0 : n.suggestedRepliesEnabled) === !0 &&
        n.handoffReason !== _ &&
        n.handoffReason !== p &&
        ((a = n.lastHandoffActor) == null ? void 0 : a.actor) === "AI" &&
        o("WAWebBizAiAgentGating").isHandoffToSuggestionsEnabled() &&
        o("WAWebBizAiHandoffToSuggestions").recordHandoffToSuggestions(e, r);
    }
    function T(e, t, n) {
      return (
        e.capiThreadControl !== t ||
        (t ===
          o("WAWebProtobufsE2E.pb")
            .Message$CloudAPIThreadControlNotification$CloudAPIThreadControl
            .CONTROL_PASSED &&
          typeof n == "boolean" &&
          (e.suggestedRepliesEnabled === !0) !== n)
      );
    }
    function D(e, t, n) {
      var r = n == null ? void 0 : n.lastHandoffActor;
      return r == null
        ? null
        : r.actor != null
          ? r.actor
          : T(e, t, n == null ? void 0 : n.suggestedRepliesEnabled)
            ? "UNKNOWN"
            : null;
    }
    function x(e, t, n) {
      var r = $(t) ? babelHelpers.extends({}, d) : {},
        o = t == null ? void 0 : t.suggestedRepliesEnabled;
      return (
        typeof o == "boolean" &&
          e.suggestedRepliesEnabled !== o &&
          (r.suggestedRepliesEnabled = o),
        n != null && e.aiLastHandoffActor !== n && (r.aiLastHandoffActor = n),
        Object.keys(r).length > 0 ? r : null
      );
    }
    function $(e) {
      return (
        (e == null ? void 0 : e.suppressNotification) === !0 ||
        ((e == null ? void 0 : e.handoffReason) === p &&
          !o("WAWebBizAiAgentGating").isAutoSuggestionsModeSyncDisabled())
      );
    }
    function P(e) {
      var t = e.chat,
        n = e.suggestedRepliesEnabled;
      return typeof n != "boolean"
        ? Promise.resolve()
        : (t.suggestedRepliesEnabled === !0) !== n
          ? t.setSuggestedRepliesEnabled(n)
          : Promise.resolve();
    }
    ((l.mutateAiReplyStatus = C),
      (l.trackAiReplyMutation = S),
      (l.recordAiReplyServerConfirmation = R),
      (l.applyServerEchoThreadControl = L));
  },
  98,
);
