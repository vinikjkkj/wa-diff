__d(
  "refetchMAIBAPlatformPendingMessages",
  [
    "Base64",
    "FBLogger",
    "MAIBAPlatformAsyncStop",
    "MAIBAPlatformTurnComplete",
    "hasMAIBAPlatformResponseText",
    "refetchMAIBAPlatformPendingMessagesQuery.graphql",
    "relay-runtime",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = "MAIBAConversationNode",
      u = 6e4,
      c = 5 * 6e4,
      d = 10 * 6e4,
      m =
        e !== void 0
          ? e
          : (e = n("refetchMAIBAPlatformPendingMessagesQuery.graphql")),
      p = new WeakMap();
    function _(e) {
      var t = p.get(e);
      return (t == null && ((t = new Set()), p.set(e, t)), t);
    }
    var f = new WeakMap();
    function g(e) {
      var t = f.get(e);
      return (t == null && ((t = new Map()), f.set(e, t)), t);
    }
    function h(e, t, n, r) {
      if (e == null) return n || r - t >= u;
      var o = Math.min(u * Math.pow(2, e.attempts - 1), c),
        a = e.lastAttemptMs + o,
        i = t + d;
      return (e.lastAttemptMs < i && (a = Math.min(a, i)), r >= a);
    }
    function y(e) {
      var t = e.getStore().getSource(),
        n = _(e),
        r = g(e),
        a = Date.now();
      for (var i of r.keys())
        o("MAIBAPlatformTurnComplete").isMAIBAPlatformNodeInFlight(e, i) ||
          r.delete(i);
      var l = [];
      for (var u of t.getRecordIDs()) {
        var c,
          d = t.get(u),
          m =
            d != null && o("relay-runtime").Record.getType(d) === s
              ? o("MAIBAPlatformTurnComplete").readMAIBAPlatformNodeTurnFields(
                  e,
                  u,
                )
              : null;
        if (
          !(
            d == null ||
            m == null ||
            n.has(u) ||
            !o("MAIBAPlatformTurnComplete").isMAIBAPlatformNodeInFlight(e, u)
          )
        ) {
          var p = o("relay-runtime").Record.getValue(d, "conversation_id"),
            f = o("relay-runtime").Record.getValue(d, "offline_threading_id"),
            y = o("relay-runtime").Record.getValue(d, "role"),
            C = Number(o("relay-runtime").Record.getValue(d, "timestamp")),
            b = o("relay-runtime").Record.getValue(
              d,
              "bot_invocation_message_otid",
            );
          if (
            !(
              typeof p != "string" ||
              typeof f != "string" ||
              typeof y != "string" ||
              !(C > 0)
            )
          ) {
            var v = (c = m.lastProgressMs) != null ? c : C,
              S = m.transportEnded === !0,
              R = r.get(u);
            (R != null &&
              (R.lastProgressMs !== v || (S && !R.transportEnded)) &&
              (r.delete(u), (R = null)),
              h(R, v, S, a) &&
                l.push({
                  botInvocationMessageOTID: typeof b == "string" ? b : null,
                  conversationId: p,
                  isDoneReceived: m.streamingState === "done",
                  lastProgressMs: v,
                  offlineThreadingId: f,
                  relayRecordId: u,
                  role: y,
                  transportEnded: S,
                }));
          }
        }
      }
      return l;
    }
    function C(e, t) {
      var n = t.lastProgressMs,
        r = t.relayRecordId,
        a = t.transportEnded,
        i = g(e);
      if (!o("MAIBAPlatformTurnComplete").isMAIBAPlatformNodeInFlight(e, r)) {
        i.delete(r);
        return;
      }
      var l = i.get(r);
      i.set(r, {
        attempts:
          l != null && l.lastProgressMs === n && l.transportEnded === a
            ? l.attempts + 1
            : 1,
        lastAttemptMs: Date.now(),
        lastProgressMs: n,
        transportEnded: a,
      });
    }
    function b(e, t) {
      var n,
        r = t.lastProgressMs,
        a = t.relayRecordId,
        i =
          (n = o("MAIBAPlatformTurnComplete").readMAIBAPlatformNodeTurnFields(
            e,
            a,
          )) == null
            ? void 0
            : n.lastProgressMs;
      Date.now() - r < d ||
        (i != null && i !== r) ||
        !o("MAIBAPlatformTurnComplete").isMAIBAPlatformNodeInFlight(e, a) ||
        (o("relay-runtime").commitLocalUpdate(e, function (e) {
          var t = e.get(a);
          if (t != null) {
            if (t.getValue("prompt") == null) {
              var n,
                r,
                i = o(
                  "MAIBAPlatformTurnComplete",
                ).readMAIBAPlatformTurnRetryRequest(t);
              t.setValue(
                (n =
                  (r = i == null ? void 0 : i.displayPrompt) != null
                    ? r
                    : i == null
                      ? void 0
                      : i.prompt) != null
                  ? n
                  : null,
                "prompt",
              );
            }
            t.setValue("error", "streaming_state");
          }
        }),
        o("MAIBAPlatformAsyncStop").releaseMAIBAPlatformAsyncStop(a));
    }
    function v(e) {
      var t = e.conversationId,
        n = e.offlineThreadingId,
        o = e.role,
        a = e.surface;
      return r("Base64").encode(
        JSON.stringify({ ecid: t, otid: n, role: o, surface: a }),
      );
    }
    function S(e, t, n, a) {
      var i = y(e),
        l = _(e);
      return (
        i.forEach(function (i) {
          var s,
            u = i.conversationId,
            c = i.offlineThreadingId,
            d = i.relayRecordId,
            p = i.role,
            _ =
              (s = n.getInteractionIDForMessageOTID(c)) != null
                ? s
                : n.getInteractionIDForMessageOTID(i.botInvocationMessageOTID);
          l.add(d);
          var f = function (t) {
            (l.delete(d), _ != null && n.onRecoveryOutcome(_, a, t));
          };
          o("relay-runtime")
            .fetchQuery(e, m, {
              id: v({
                conversationId: u,
                offlineThreadingId: c,
                role: p,
                surface: t,
              }),
            })
            .subscribe({
              complete: function () {
                l.delete(d);
              },
              error: function (n) {
                (r("FBLogger")("axp_maiba_platform")
                  .catching(n)
                  .warn(
                    "MAIBA platform recovery fetch failed for otid %s trigger %s",
                    c,
                    a,
                  ),
                  f("fail"),
                  C(e, i));
              },
              next: function (r) {
                var t = r.fetch__MAIBAConversationNode;
                if (t == null) {
                  (f("not_found"), b(e, i), C(e, i));
                  return;
                }
                (f("success"),
                  C(e, i),
                  o("MAIBAPlatformTurnComplete").isMAIBAPlatformTurnComplete(
                    t.streaming_state,
                    null,
                    t.message_origin,
                  ) &&
                    (_ != null &&
                      p === "assistant" &&
                      !i.isDoneReceived &&
                      t.streaming_state === "done" &&
                      o(
                        "hasMAIBAPlatformResponseText",
                      ).hasMAIBAPlatformResponseText(t.responses) &&
                      n.onResponseReceived(_),
                    o("MAIBAPlatformAsyncStop").releaseMAIBAPlatformAsyncStop(
                      d,
                    )));
              },
            });
        }),
        i
      );
    }
    l.default = S;
  },
  98,
);
