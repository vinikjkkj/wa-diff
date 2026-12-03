__d(
  "WAWebPathfinderKeyboard",
  [
    "WAWebPathfinderAccountToken",
    "WAWebPathfinderEditKey",
    "WAWebPathfinderFieldEmptiness",
    "WAWebPathfinderHeldBackScreen",
    "WAWebPathfinderHeldBackSurface",
    "WAWebPathfinderLogger",
    "WAWebPathfinderScreenName",
    "WAWebUnifiedSession",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    var e = new Set([
      "button",
      "checkbox",
      "color",
      "file",
      "image",
      "radio",
      "range",
      "reset",
      "submit",
    ]);
    function s(t) {
      return t instanceof HTMLInputElement
        ? !e.has(t.type)
        : t instanceof HTMLTextAreaElement || t.isContentEditable;
    }
    var u = 2e3,
      c = null,
      d = null,
      m = new WeakMap(),
      p = 0,
      _ = null,
      f = null,
      g = null,
      h = null,
      y = null,
      C = null,
      b = 0,
      v = null,
      S = new WeakSet();
    function R(e) {
      var t,
        n,
        r,
        a = o("WAWebPathfinderScreenName").getCurrentScreenName();
      return (t =
        (n =
          (r = o("WAWebPathfinderHeldBackSurface").captureHeldBackSurface(e)) !=
          null
            ? r
            : o("WAWebPathfinderHeldBackSurface").captureHeldBackScreen(a)) !=
        null
          ? n
          : o("WAWebPathfinderHeldBackScreen").claimedLeavingVerdict(a)) != null
        ? t
        : null;
    }
    function L(e) {
      var t,
        n = e.target;
      !(n instanceof HTMLElement) ||
        !s(n) ||
        r("justknobx")._("8647") ||
        S.has(n) ||
        (C != null && window.clearTimeout(C),
        (f = n),
        (g = (t = _ != null && m.get(n) === _ ? d : null) != null ? t : R(n)),
        (h = o(
          "WAWebPathfinderAccountToken",
        ).getPathfinderCaptureAccountToken()),
        (y = D()),
        (v = b),
        (C = window.setTimeout(function () {
          C = null;
          var e = f,
            t = g,
            n = h,
            r = y,
            a = v;
          if (
            ((f = null),
            (g = null),
            (h = null),
            (y = null),
            (v = null),
            !(e == null || r == null || r !== D()))
          ) {
            var i = o("WAWebPathfinderFieldEmptiness").getContentChangedIsEmpty(
              e,
            );
            i != null &&
              (E(e, a),
              o("WAWebPathfinderLogger").emitPathfinderEvent({
                accountTokenAtCapture: n,
                eventType: "CONTENT_CHANGED",
                context: JSON.stringify({ is_empty: String(i) }),
                heldBackSurface: t,
                screenName: o(
                  "WAWebPathfinderScreenName",
                ).getCurrentScreenName(),
                timestampMs: Date.now(),
              }));
          }
        }, u)));
    }
    function E(e, t) {
      t === b && S.add(e);
    }
    function k() {
      (C != null && (window.clearTimeout(C), (C = null)),
        (f = null),
        (g = null),
        (h = null),
        (y = null),
        (v = null));
    }
    function I(e) {
      var t = e.target;
      if (!(!(t instanceof HTMLElement) || !s(t))) {
        (b++,
          o("WAWebPathfinderFieldEmptiness").markPasswordField(t),
          S.delete(t));
        var n = o("WAWebPathfinderEditKey").getStableEditKey(t);
        n != null &&
          c !== n &&
          ((c = n),
          (_ = p++),
          m.set(t, _),
          (d = R(t)),
          o("WAWebPathfinderLogger").emitPathfinderEvent({
            eventType: "BEGIN_EDITING",
            heldBackSurface: d,
            isInputEmpty: o("WAWebPathfinderFieldEmptiness").getLoggedIsEmpty(
              t,
            ),
            screenName: o("WAWebPathfinderScreenName").getCurrentScreenName(),
            targetTrackingId: n,
            timestampMs: Date.now(),
          }));
      }
    }
    function T(e) {
      var t = e.target;
      if (!(!(t instanceof HTMLElement) || !s(t))) {
        var n =
          _ != null && m.get(t) === _
            ? c
            : o("WAWebPathfinderEditKey").getStableEditKey(t);
        if (n == null) {
          c = null;
          return;
        }
        if (c === n) {
          var r = d;
          ((c = null),
            (_ = null),
            (d = null),
            o("WAWebPathfinderLogger").emitPathfinderEvent({
              eventType: "END_EDITING",
              heldBackSurface: r,
              isInputEmpty: o("WAWebPathfinderFieldEmptiness").getLoggedIsEmpty(
                t,
              ),
              screenName: o("WAWebPathfinderScreenName").getCurrentScreenName(),
              targetTrackingId: n,
              timestampMs: Date.now(),
            }));
        }
      }
    }
    function D() {
      var e = o("WAWebUnifiedSession").UnifiedSessionManager.getSessionId();
      return e !== "" ? e : null;
    }
    ((l.handleInput = L),
      (l.discardPendingContentChanged = k),
      (l.handleFocusIn = I),
      (l.handleFocusOut = T));
  },
  98,
);
