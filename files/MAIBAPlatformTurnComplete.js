__d(
  "MAIBAPlatformTurnComplete",
  ["XFBMAIBAMessageOrigin.facebook", "relay-runtime"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "maiba_platform_turn_complete",
      s = "maiba_platform_transport_ended",
      u = "maiba_platform_last_progress_ms",
      c = "maiba_platform_retry_prompt",
      d = "maiba_platform_retry_display_prompt",
      m = "maiba_platform_retry_inputs";
    function p(t, n, r) {
      for (var o of n) {
        var a = t.get(o);
        (r.turnComplete != null && (a == null || a.setValue(r.turnComplete, e)),
          a == null || a.setValue(r.transportEnded, s));
      }
    }
    function _(e, t) {
      var n = Date.now();
      for (var r of t) {
        var o;
        (o = e.get(r)) == null || o.setValue(n, u);
      }
      p(e, t, { transportEnded: !1, turnComplete: !1 });
    }
    function f(e, t) {
      p(e, t, { transportEnded: !0, turnComplete: !0 });
    }
    function g(e, t) {
      p(e, t, { transportEnded: !0 });
    }
    function h(e) {
      return Array.isArray(e) && e.length > 0 ? e : void 0;
    }
    function y(e) {
      var t = h(e.selectedAssets),
        n = h(e.userMediaAttachments);
      if (t == null && n == null) return null;
      var r = {
        selected_assets: t != null ? t : void 0,
        user_media_attachments: n != null ? n : void 0,
      };
      return JSON.stringify(r);
    }
    function C(e) {
      var t, n;
      if (typeof e != "string" || e === "") return {};
      var r;
      try {
        r = JSON.parse(e);
      } catch (e) {
        return {};
      }
      return {
        selectedAssets: h((t = r) == null ? void 0 : t.selected_assets),
        userMediaAttachments: h(
          (n = r) == null ? void 0 : n.user_media_attachments,
        ),
      };
    }
    function b(e, t, n) {
      var r = y(n);
      for (var o of t) {
        var a = e.get(o);
        (a == null || a.setValue(n.prompt, c),
          a == null || a.setValue(n.displayPrompt, d),
          a == null || a.setValue(r, m));
      }
    }
    function v(e) {
      var t = e.getValue(c),
        n = e.getValue(d);
      return typeof t == "string"
        ? babelHelpers.extends({}, C(e.getValue(m)), {
            displayPrompt: typeof n == "string" ? n : null,
            prompt: t,
          })
        : null;
    }
    function S(e, t, n) {
      return e === "error" || e === "CLIENT_STOP"
        ? !0
        : e === "done" && (t !== !1 || n === "HISTORICAL");
    }
    function R(e, t, n, r) {
      return n !== !0 && !S(e, t, r);
    }
    function L(t, n) {
      var a = t.getStore().getSource().get(n),
        i =
          a != null
            ? o("relay-runtime").Record.getValue(a, "streaming_state")
            : null;
      if (a == null || typeof i != "string") return null;
      var l = o("relay-runtime").Record.getValue(a, e),
        c = o("relay-runtime").Record.getValue(a, s),
        d = o("relay-runtime").Record.getValue(a, "message_origin"),
        m = o("relay-runtime").Record.getValue(a, u);
      return {
        lastProgressMs: typeof m == "number" ? m : null,
        messageOrigin:
          typeof d == "string"
            ? r("XFBMAIBAMessageOrigin.facebook").cast(d)
            : null,
        streamingState: i,
        transportEnded: typeof c == "boolean" ? c : null,
        turnComplete: typeof l == "boolean" ? l : null,
      };
    }
    function E(e, t) {
      var n = L(e, t);
      return n != null && !S(n.streamingState, n.turnComplete, n.messageOrigin);
    }
    function k(e, t) {
      var n,
        r = e.getStore().getSource(),
        a = r.get(t),
        i =
          a != null
            ? (n = o("relay-runtime").Record.getLinkedRecordIDs(a, "edges")) ==
              null
              ? void 0
              : n.at(-1)
            : null,
        l = i != null ? r.get(i) : null,
        s =
          l != null
            ? o("relay-runtime").Record.getLinkedRecordID(l, "node")
            : null,
        u = s != null ? L(e, s) : null;
      return (
        u != null &&
        R(u.streamingState, u.turnComplete, u.transportEnded, u.messageOrigin)
      );
    }
    ((l.markMAIBAPlatformTurnInFlight = _),
      (l.markMAIBAPlatformTurnComplete = f),
      (l.markMAIBAPlatformTransportEnded = g),
      (l.parseMAIBAPlatformTurnRetryInputs = C),
      (l.bindMAIBAPlatformTurnRetryRequest = b),
      (l.readMAIBAPlatformTurnRetryRequest = v),
      (l.isMAIBAPlatformTurnComplete = S),
      (l.isMAIBAPlatformTurnHoldingComposer = R),
      (l.readMAIBAPlatformNodeTurnFields = L),
      (l.isMAIBAPlatformNodeInFlight = E),
      (l.isMAIBAPlatformTurnInFlight = k));
  },
  98,
);
