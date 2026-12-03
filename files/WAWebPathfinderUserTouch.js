__d(
  "WAWebPathfinderUserTouch",
  [
    "WAWebPathfinderAccountToken",
    "WAWebPathfinderHeldBackScreen",
    "WAWebPathfinderHeldBackSurface",
    "WAWebPathfinderLogger",
    "WAWebPathfinderPIIFilter",
    "WAWebPathfinderScreenName",
    "WAWebUA",
    "WAWebUnifiedSession",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 10,
      s = /^(?:label-)?list-item--?\d+$/,
      u = "list-item",
      c = 50,
      d = 300,
      m = 2e3,
      p = 2e3,
      _ = 0,
      f = null,
      g = null,
      h = null,
      y = null,
      C = null,
      b = null,
      v = null,
      S = 0,
      R = null;
    function L(e) {
      e === void 0 && (e = se());
      var t = h === e ? g : null;
      return (k(), t);
    }
    function E() {
      k();
    }
    function k() {
      ((g = null), (h = null));
    }
    function I() {
      C != null && (b = se());
    }
    function T() {
      f != null &&
        (f.heldBackSurface = o(
          "WAWebPathfinderHeldBackSurface",
        ).HeldBackSurface.SCREEN_LOCK);
    }
    function D(e, t) {
      var n,
        r,
        a = o("WAWebPathfinderScreenName").getCurrentScreenName();
      return (n =
        (r = o("WAWebPathfinderHeldBackSurface").captureHeldBackSurface(e)) !=
        null
          ? r
          : o("WAWebPathfinderHeldBackSurface").isHeldBackScreen(a)
            ? a
            : null) != null
        ? n
        : o("WAWebPathfinderHeldBackSurface").isHeldBackTapTrackingId(t) ||
            o("WAWebPathfinderHeldBackSurface").isInsideHeldTapElement(e)
          ? o("WAWebPathfinderHeldBackSurface").HeldBackSurface.SCREEN_LOCK
          : null;
    }
    function x() {
      return S;
    }
    function $(e) {
      var t = e.accountTokenAtCapture,
        n = e.duplicateCount,
        r = e.eventType,
        a = e.heldBackSurface,
        i = e.isTriggerless,
        l = e.sessionId,
        s = e.targetType,
        u = e.timestampMs,
        c = e.trackingId,
        d = o("WAWebPathfinderScreenName").getCurrentScreenName();
      if (
        !ue(l) ||
        o("WAWebPathfinderHeldBackSurface").isHeldBackEvent({
          heldBackSurface: a,
          screenName: d,
        }) ||
        o("WAWebPathfinderHeldBackScreen").claimedLeavingVerdict(d) != null
      ) {
        P(r, null, l);
        return;
      }
      var m = o("WAWebPathfinderLogger").emitPathfinderEvent({
        accountTokenAtCapture: t,
        eventType: r,
        debounceCount: n > 0 ? n : void 0,
        heldBackSurface: a,
        screenName: d,
        targetTrackingId: c,
        targetType: s,
        timestampMs: u,
      });
      P(r, m && !i ? c : null, l);
    }
    function P(e, t, n) {
      N(e) && ((g = t), (h = t != null ? n : null));
    }
    function N(e) {
      return e === "TAP" || e === "DOUBLE_TAP";
    }
    function M() {
      (k(), f != null && (f.isTriggerless = !0));
    }
    var w = { UP: 1, DOWN: 2, LEFT: 3, RIGHT: 4 };
    function A(e) {
      var t = Math.abs(e.deltaX),
        n = Math.abs(e.deltaY);
      return t === 0 && n === 0
        ? null
        : n >= t
          ? e.deltaY > 0
            ? w.DOWN
            : w.UP
          : e.deltaX > 0
            ? w.RIGHT
            : w.LEFT;
    }
    function F(e, t, n, r) {
      o("WAWebPathfinderLogger").emitPathfinderEvent({
        eventType: "SCROLL",
        heldBackSurface: e,
        screenName: t,
        timestampMs: n,
        gestureDirection: r,
      });
    }
    function O(e) {
      var t = e.accountTokenAtCapture,
        n = e.heldBackSurface,
        r = e.pressKind,
        a = e.targetType,
        i = e.timestampMs,
        l = e.trackingId;
      o("WAWebPathfinderLogger").emitPathfinderEvent({
        accountTokenAtCapture: t,
        eventType: "LONG_PRESS",
        heldBackSurface: n,
        pressKind: r,
        screenName: o("WAWebPathfinderScreenName").getCurrentScreenName(),
        targetTrackingId: l,
        targetType: a,
        timestampMs: i,
      });
    }
    function B(e, t) {
      var n = H(e);
      n != null &&
        O({
          trackingId: n,
          targetType: q(e),
          timestampMs: Date.now(),
          pressKind: t,
          heldBackSurface: D(e, n),
        });
    }
    function W(e) {
      var t;
      return (t = e.getAttribute("data-testid")) != null
        ? t
        : e.getAttribute("testid");
    }
    function q(e) {
      return e.tagName.toLowerCase();
    }
    function U(e) {
      return (
        e.button === _ &&
        e.ctrlKey &&
        o("WAWebUA").UA.os === o("WAWebUA").OS_TYPE.MAC
      );
    }
    function V(t) {
      if (t instanceof HTMLElement) return t;
      if (!(t instanceof Element) || !r("justknobx")._("8301")) return null;
      for (var n = t, o = 0; n != null && o < e; ) {
        if (n instanceof HTMLElement) return n;
        ((n = n.parentElement), o++);
      }
      return null;
    }
    function H(t) {
      for (var n = t, r = 0, a = []; n instanceof HTMLElement && r < e; ) {
        var i = W(n);
        if (i != null) {
          if (o("WAWebPathfinderPIIFilter").hasUnsafePathfinderTrackingId(i))
            return null;
          i !== "" && a.push(i);
        }
        ((n = n.parentElement), r++);
      }
      return G(a);
    }
    function G(e) {
      for (var t = "", n = e.length - 1; n >= 0; n--) {
        var r = e[n];
        s.test(r) || (t = t === "" ? r : t + "/" + r);
      }
      return t !== "" ? t : e.length > 0 ? u : null;
    }
    function z(e) {
      if (!(e instanceof MouseEvent && U(e))) {
        var t = V(e.target);
        if (!X(e, t)) {
          if (t == null) {
            M();
            return;
          }
          var n = Date.now(),
            r = H(t);
          if (r == null) {
            M();
            return;
          }
          var a = q(t),
            i = se(),
            l = j(t),
            s = K(t, i);
          Q(t, n);
          var u = window.setTimeout(function () {
            var e = f;
            e != null &&
              e.timer === u &&
              ($({
                accountTokenAtCapture: e.accountToken,
                duplicateCount: e.duplicateCount,
                eventType: "TAP",
                heldBackSurface: e.heldBackSurface,
                isTriggerless: e.isTriggerless,
                sessionId: e.sessionId,
                targetType: e.targetType,
                timestampMs: e.timestampMs,
                trackingId: e.trackingId,
              }),
              (f = null));
          }, d);
          f = {
            timer: u,
            target: t,
            trackingId: r,
            targetType: a,
            timestampMs: n,
            heldBackSurface: D(t, r),
            isTriggerless: !1,
            nativeTimeStamp: e.timeStamp,
            duplicateCount: 0,
            replacedDuplicateCount: l,
            accountToken: o(
              "WAWebPathfinderAccountToken",
            ).getPathfinderCaptureAccountToken(),
            sessionId: i,
            canDoubleTap: s,
          };
        }
      }
    }
    function j(e) {
      var t = f;
      return t != null && t.target === e ? t.duplicateCount : 0;
    }
    function K(e, t) {
      var n = f;
      return n == null || n.target !== e || n.sessionId === t;
    }
    function Q(e, t) {
      var n = f;
      n != null &&
        (window.clearTimeout(n.timer),
        n.target !== e && t - n.timestampMs >= c
          ? $({
              accountTokenAtCapture: n.accountToken,
              duplicateCount: n.duplicateCount,
              eventType: "TAP",
              heldBackSurface: n.heldBackSurface,
              isTriggerless: n.isTriggerless,
              sessionId: n.sessionId,
              targetType: n.targetType,
              timestampMs: n.timestampMs,
              trackingId: n.trackingId,
            })
          : n.target !== e && S++);
    }
    function X(e, t) {
      var n = J(e, t);
      return ((v = null), n || Y(t, e));
    }
    function Y(e, t) {
      var n = f;
      return e == null ||
        n == null ||
        n.target !== e ||
        n.nativeTimeStamp !== t.timeStamp
        ? !1
        : (n.duplicateCount++, !0);
    }
    function J(e, t) {
      return (
        v != null &&
        e instanceof MouseEvent &&
        e.detail !== 0 &&
        (t == null ? void 0 : t.contains(v)) === !0
      );
    }
    function Z(e) {
      var t = ee(e);
      if (t != null) {
        var n = f;
        if (n != null) {
          (window.clearTimeout(n.timer),
            (f = null),
            $({
              accountTokenAtCapture: n.accountToken,
              duplicateCount: n.duplicateCount + n.replacedDuplicateCount,
              eventType: "DOUBLE_TAP",
              heldBackSurface: n.heldBackSurface,
              isTriggerless: n.isTriggerless,
              sessionId: n.sessionId,
              targetType: n.targetType,
              timestampMs: n.timestampMs,
              trackingId: n.trackingId,
            }));
          return;
        }
        var r = H(t);
        if (r == null) {
          M();
          return;
        }
        $({
          duplicateCount: 0,
          eventType: "DOUBLE_TAP",
          heldBackSurface: D(t, r),
          isTriggerless: !1,
          sessionId: se(),
          targetType: q(t),
          timestampMs: Date.now(),
          trackingId: r,
        });
      }
    }
    function ee(e) {
      var t,
        n = te(e);
      return ((t = f) == null ? void 0 : t.canDoubleTap) === !1 ? null : n;
    }
    function te(e) {
      return e.timeStamp === R ? null : ((R = e.timeStamp), V(e.target));
    }
    function ne(e) {
      if (y == null && e instanceof WheelEvent) {
        var t = Date.now(),
          n = o("WAWebPathfinderScreenName").getCurrentScreenName(),
          r = A(e);
        ((y = window.setTimeout(function () {
          y = null;
        }, m)),
          F(
            o("WAWebPathfinderHeldBackSurface").captureHeldBackSurface(
              e.target,
            ),
            n,
            t,
            r,
          ));
      }
    }
    function re(e) {
      if (y == null && !oe(e == null ? void 0 : e.target)) {
        var t = Date.now(),
          n = o("WAWebPathfinderScreenName").getCurrentScreenName();
        ((y = window.setTimeout(function () {
          y = null;
        }, m)),
          F(
            o("WAWebPathfinderHeldBackSurface").captureHeldBackSurface(
              e == null ? void 0 : e.target,
            ),
            n,
            t,
          ));
      }
    }
    function oe(e) {
      if (e instanceof HTMLInputElement || e instanceof HTMLTextAreaElement)
        return !0;
      var t =
        e instanceof HTMLElement ? e.getAttribute("contenteditable") : null;
      return t != null && t !== "false";
    }
    function ae(e) {
      if (!(!(e instanceof PointerEvent) || e.button !== 0)) {
        var t = V(e.target);
        if (
          t != null &&
          (C != null && (window.clearTimeout(C), (C = null)), (v = null), !U(e))
        ) {
          var n = H(t);
          if (n != null) {
            var r = q(t),
              a = Date.now(),
              i = D(t, n),
              l = o(
                "WAWebPathfinderAccountToken",
              ).getPathfinderCaptureAccountToken();
            ((b = se()),
              (C = window.setTimeout(function () {
                ((C = null),
                  (v = t),
                  ue(b) &&
                    O({
                      trackingId: n,
                      targetType: r,
                      timestampMs: a,
                      pressKind: "long_hold",
                      heldBackSurface: i,
                      accountTokenAtCapture: l,
                    }));
              }, p)));
          }
        }
      }
    }
    function ie(e) {
      !(e instanceof PointerEvent) ||
        e.button !== 0 ||
        (C != null && (window.clearTimeout(C), (C = null)));
    }
    function le() {
      C != null && (window.clearTimeout(C), (C = null));
    }
    function se() {
      var e = o("WAWebUnifiedSession").UnifiedSessionManager.getSessionId();
      return e !== "" ? e : null;
    }
    function ue(e) {
      return e != null && e === se();
    }
    function ce() {
      (f != null && (window.clearTimeout(f.timer), (f = null)),
        y != null && (window.clearTimeout(y), (y = null)),
        C != null && (window.clearTimeout(C), (C = null)),
        (v = null),
        (R = null));
    }
    ((l.consumeLastTapTrackingId = L),
      (l.discardTapCause = E),
      (l.continuePendingPressInSession = I),
      (l.withholdPendingPathfinderTap = T),
      (l.getRapidFireSuppressedCount = x),
      (l.commitTargetLongPress = B),
      (l.isMacContextClick = U),
      (l.resolveTapElement = V),
      (l.getAncestorTrackingPath = H),
      (l.handleClick = z),
      (l.handleDoubleClick = Z),
      (l.handleWheel = ne),
      (l.handleScroll = re),
      (l.handlePointerDown = ae),
      (l.handlePointerUp = ie),
      (l.handlePointerCancel = le),
      (l.disposePathfinderUserTouch = ce));
  },
  98,
);
