__d(
  "WAWebPathfinderUserTouch",
  [
    "WAWebPathfinderAccountToken",
    "WAWebPathfinderEditingStartBinding",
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
      d = 550,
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
      e === void 0 && (e = ve());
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
      C != null && (b = ve());
    }
    function T() {
      f != null &&
        ((f.heldBackSurface = o(
          "WAWebPathfinderHeldBackSurface",
        ).HeldBackSurface.SCREEN_LOCK),
        (f.lastClickHeldBackSurface = o(
          "WAWebPathfinderHeldBackSurface",
        ).HeldBackSurface.SCREEN_LOCK),
        (f.doubleTapHeldBackSurface = o(
          "WAWebPathfinderHeldBackSurface",
        ).HeldBackSurface.SCREEN_LOCK));
    }
    function D(e, t, n) {
      var r, a;
      return (r =
        (a = o("WAWebPathfinderHeldBackSurface").captureHeldBackSurface(e)) !=
        null
          ? a
          : x(n)) != null
        ? r
        : o("WAWebPathfinderHeldBackSurface").isHeldBackTapTrackingId(t) ||
            o("WAWebPathfinderHeldBackSurface").isInsideHeldTapElement(e)
          ? o("WAWebPathfinderHeldBackSurface").HeldBackSurface.SCREEN_LOCK
          : null;
    }
    function x(e) {
      var t, n;
      return (t =
        (n = o("WAWebPathfinderHeldBackSurface").isHeldBackScreen(e)
          ? e
          : null) != null
          ? n
          : o("WAWebPathfinderHeldBackSurface").captureHeldBackScreen(e)) !=
        null
        ? t
        : o("WAWebPathfinderHeldBackScreen").claimedLeavingVerdict(e);
    }
    function $() {
      return S;
    }
    function P(e) {
      var t = e.accountTokenAtCapture,
        n = e.eventType,
        r = e.heldBackSurface,
        a = e.isTriggerless,
        i = e.repeatCount,
        l = e.screenName,
        s = e.sessionId,
        u = e.targetType,
        c = e.timestampMs,
        d = e.trackingId;
      if (!Se(s) || N(r, l)) {
        w(n, null, s);
        return;
      }
      var m = o("WAWebPathfinderLogger").emitPathfinderEvent({
        accountTokenAtCapture: t,
        eventType: n,
        debounceCount: i > 0 ? i : void 0,
        heldBackSurface: r,
        screenName: l,
        targetTrackingId: d,
        targetType: u,
        timestampMs: c,
      });
      w(n, m && !a ? d : null, s);
    }
    function N(e, t) {
      if (e != null || M(t)) return !0;
      var n = o("WAWebPathfinderScreenName").getCurrentScreenName();
      return (
        (n !== t && M(n)) ||
        o("WAWebPathfinderHeldBackScreen").claimedLeavingVerdict(n) != null
      );
    }
    function M(e) {
      return (
        o("WAWebPathfinderHeldBackSurface").isHeldBackScreen(e) ||
        o("WAWebPathfinderHeldBackSurface").captureHeldBackScreen(e) != null
      );
    }
    function w(e, t, n) {
      A(e) && ((g = t), (h = t != null ? n : null));
    }
    function A(e) {
      return e === "TAP" || e === "DOUBLE_TAP";
    }
    function F() {
      (k(), f != null && (f.isTriggerless = !0));
    }
    var O = { UP: 1, DOWN: 2, LEFT: 3, RIGHT: 4 };
    function B(e) {
      var t = Math.abs(e.deltaX),
        n = Math.abs(e.deltaY);
      return t === 0 && n === 0
        ? null
        : n >= t
          ? e.deltaY > 0
            ? O.DOWN
            : O.UP
          : e.deltaX > 0
            ? O.RIGHT
            : O.LEFT;
    }
    function W(e, t, n, r) {
      o("WAWebPathfinderLogger").emitPathfinderEvent({
        eventType: "SCROLL",
        heldBackSurface: e,
        screenName: t,
        timestampMs: n,
        gestureDirection: r,
      });
    }
    function q(e) {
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
    function U(e, t) {
      var n = j(e);
      n != null &&
        q({
          trackingId: n,
          targetType: H(e),
          timestampMs: Date.now(),
          pressKind: t,
          heldBackSurface: D(
            e,
            n,
            o("WAWebPathfinderScreenName").getCurrentScreenName(),
          ),
        });
    }
    function V(e) {
      var t;
      return (t = e.getAttribute("data-testid")) != null
        ? t
        : e.getAttribute("testid");
    }
    function H(e) {
      return e.tagName.toLowerCase();
    }
    function G(e) {
      return (
        e.button === _ &&
        e.ctrlKey &&
        o("WAWebUA").UA.os === o("WAWebUA").OS_TYPE.MAC
      );
    }
    function z(t) {
      if (t instanceof HTMLElement) return t;
      if (!(t instanceof Element) || !r("justknobx")._("8301")) return null;
      for (var n = t, o = 0; n != null && o < e; ) {
        if (n instanceof HTMLElement) return n;
        ((n = n.parentElement), o++);
      }
      return null;
    }
    function j(t) {
      for (var n = t, r = 0, a = []; n instanceof HTMLElement && r < e; ) {
        var i = V(n);
        if (i != null) {
          if (o("WAWebPathfinderPIIFilter").hasUnsafePathfinderTrackingId(i))
            return null;
          i !== "" && a.push(i);
        }
        ((n = n.parentElement), r++);
      }
      return K(a);
    }
    function K(e) {
      for (var t = "", n = e.length - 1; n >= 0; n--) {
        var r = e[n];
        s.test(r) || (t = t === "" ? r : t + "/" + r);
      }
      return t !== "" ? t : e.length > 0 ? u : null;
    }
    function Q(e) {
      if (!(e instanceof MouseEvent && G(e))) {
        var t = z(e.target);
        if (!ie(e, t)) {
          if (t == null) {
            Z();
            return;
          }
          var n = j(t);
          if (n == null) {
            Z();
            return;
          }
          X(e, t, n);
        }
      }
    }
    function X(e, t, n) {
      var r,
        a,
        i = Date.now(),
        l = self.performance.now(),
        s = ve(),
        u = o("WAWebPathfinderScreenName").getCurrentScreenName(),
        c = D(t, n, u);
      if (!J(t, n, s, e, i, l, u, c)) {
        var m = ne(t, s),
          p = re(t, s, i),
          _ = {
            timer: 0,
            target: t,
            trackingId: n,
            targetType: H(t),
            timestampMs: i,
            lastClickAtMs: i,
            firstClickAtPerfMs: l,
            lastClickAtPerfMs: l,
            lastClickScreenName: u,
            lastClickHeldBackSurface: c,
            isLastClickNative: de(e),
            areLastTwoClicksNative: !1,
            heldBackSurface: c,
            heldBackSurfaceBeforeLastClick: null,
            heldBackSurfaceBeforeLastTwoClicks: null,
            isTriggerless: !1,
            firstNativeTimeStamp: e.timeStamp,
            nativeTimeStamp: e.timeStamp,
            repeatCount: 0,
            accountToken: o(
              "WAWebPathfinderAccountToken",
            ).getPathfinderCaptureAccountToken(),
            sessionId: s,
            screenName: u,
            doubleTapScreenName: p != null ? p.lastClickScreenName : u,
            doubleTapHeldBackSurface:
              (r = p == null ? void 0 : p.lastClickHeldBackSurface) != null
                ? r
                : c,
            doubleTapTimestampMs:
              (a = p == null ? void 0 : p.lastClickAtMs) != null ? a : i,
            canDoubleTap: m,
            displacedTap: p,
          };
        ((f = _), Y(_, d));
      }
    }
    function Y(e, t) {
      var n = e.repeatCount,
        r = window.setTimeout(function () {
          if (!(f !== e || e.timer !== r)) {
            var t = Math.min(
              d,
              e.lastClickAtPerfMs + d - self.performance.now(),
            );
            if (e.repeatCount !== n && t > 0) {
              Y(e, t);
              return;
            }
            ((f = null), ee(e, e.repeatCount));
          }
        }, t);
      e.timer = r;
    }
    function J(e, t, n, r, a, i, l, s) {
      var u,
        c = f;
      return c == null ||
        c.target !== e ||
        c.trackingId !== t ||
        c.sessionId !== n ||
        c.accountToken !==
          o("WAWebPathfinderAccountToken").getPathfinderCaptureAccountToken() ||
        i - c.firstClickAtPerfMs >= d ||
        r.timeStamp - c.firstNativeTimeStamp >= d
        ? !1
        : (c.repeatCount++,
          (c.doubleTapTimestampMs = c.lastClickAtMs),
          (c.doubleTapScreenName = c.lastClickScreenName),
          (c.doubleTapHeldBackSurface = c.lastClickHeldBackSurface),
          (c.lastClickAtMs = a),
          (c.lastClickAtPerfMs = i),
          (c.lastClickScreenName = l),
          (c.lastClickHeldBackSurface = s),
          (c.areLastTwoClicksNative = c.isLastClickNative && de(r)),
          (c.isLastClickNative = de(r)),
          (c.nativeTimeStamp = r.timeStamp),
          (c.heldBackSurfaceBeforeLastTwoClicks =
            c.heldBackSurfaceBeforeLastClick),
          (c.heldBackSurfaceBeforeLastClick = c.heldBackSurface),
          (u = c.heldBackSurface) != null || (c.heldBackSurface = s),
          (c.canDoubleTap = !0),
          !0);
    }
    function Z() {
      F();
      var e = f;
      e != null &&
        (window.clearTimeout(e.timer), (f = null), ee(e, e.repeatCount));
    }
    function ee(e, t, n) {
      (n === void 0 && (n = e.heldBackSurface),
        te(e),
        P({
          accountTokenAtCapture: e.accountToken,
          repeatCount: t,
          eventType: "TAP",
          heldBackSurface: n,
          isTriggerless: e.isTriggerless,
          screenName: e.screenName,
          sessionId: e.sessionId,
          targetType: e.targetType,
          timestampMs: e.timestampMs,
          trackingId: e.trackingId,
        }));
    }
    function te(e) {
      var t = e.displacedTap;
      t != null && ((e.displacedTap = null), ee(t, t.repeatCount));
    }
    function ne(e, t) {
      var n = f;
      return n == null || n.target !== e || n.sessionId === t;
    }
    function re(e, t, n) {
      var r = f;
      return r == null
        ? null
        : (window.clearTimeout(r.timer),
          (f = null),
          oe(r, e, t)
            ? (te(r), r)
            : (r.target === e || n - r.lastClickAtMs >= c
                ? ee(r, r.repeatCount)
                : ae(r),
              null));
    }
    function oe(e, t, n) {
      return e.target === t && e.sessionId === n;
    }
    function ae(e) {
      (S++,
        e.repeatCount > 0
          ? ee(e, e.repeatCount - 1, e.heldBackSurfaceBeforeLastClick)
          : te(e));
    }
    function ie(e, t) {
      var n = se(e, t);
      return ((v = null), n || le(t, e));
    }
    function le(e, t) {
      var n = f;
      return (
        e != null &&
        n != null &&
        n.target === e &&
        n.nativeTimeStamp === t.timeStamp
      );
    }
    function se(e, t) {
      return (
        v != null &&
        e instanceof MouseEvent &&
        e.detail !== 0 &&
        (t == null ? void 0 : t.contains(v)) === !0
      );
    }
    function ue(e) {
      var t = pe(e),
        n = f;
      t == null ||
        n == null ||
        n.target !== t ||
        !ce(n) ||
        (window.clearTimeout(n.timer), (f = null), me(n));
    }
    function ce(e) {
      if (e.repeatCount > 0) return e.areLastTwoClicksNative;
      var t = e.displacedTap;
      return (
        t != null &&
        t.accountToken === e.accountToken &&
        t.isLastClickNative &&
        e.isLastClickNative
      );
    }
    function de(e) {
      return e instanceof MouseEvent && e.detail > 0;
    }
    function me(e) {
      var t,
        n = e.displacedTap;
      (e.repeatCount === 0 &&
        n != null &&
        ((e.displacedTap = null),
        n.repeatCount > 0 &&
          ee(n, n.repeatCount - 1, n.heldBackSurfaceBeforeLastClick)),
        te(e),
        e.repeatCount >= 2 &&
          ee(e, e.repeatCount - 2, e.heldBackSurfaceBeforeLastTwoClicks),
        P({
          accountTokenAtCapture: e.accountToken,
          repeatCount: 0,
          eventType: "DOUBLE_TAP",
          heldBackSurface:
            (t = e.doubleTapHeldBackSurface) != null
              ? t
              : e.lastClickHeldBackSurface,
          isTriggerless: e.isTriggerless,
          screenName: e.doubleTapScreenName,
          sessionId: e.sessionId,
          targetType: e.targetType,
          timestampMs: e.doubleTapTimestampMs,
          trackingId: e.trackingId,
        }));
    }
    function pe(e) {
      var t,
        n = _e(e);
      return ((t = f) == null ? void 0 : t.canDoubleTap) === !1 ? null : n;
    }
    function _e(e) {
      return e.timeStamp === R ? null : ((R = e.timeStamp), z(e.target));
    }
    function fe(e) {
      if (y == null && e instanceof WheelEvent) {
        var t = Date.now(),
          n = o("WAWebPathfinderScreenName").getCurrentScreenName(),
          r = B(e);
        ((y = window.setTimeout(function () {
          y = null;
        }, m)),
          W(
            o("WAWebPathfinderHeldBackSurface").captureHeldBackSurface(
              e.target,
            ),
            n,
            t,
            r,
          ));
      }
    }
    function ge(e) {
      if (y == null && !he(e == null ? void 0 : e.target)) {
        var t = Date.now(),
          n = o("WAWebPathfinderScreenName").getCurrentScreenName();
        ((y = window.setTimeout(function () {
          y = null;
        }, m)),
          W(
            o("WAWebPathfinderHeldBackSurface").captureHeldBackSurface(
              e == null ? void 0 : e.target,
            ),
            n,
            t,
          ));
      }
    }
    function he(e) {
      if (e instanceof HTMLInputElement || e instanceof HTMLTextAreaElement)
        return !0;
      var t =
        e instanceof HTMLElement ? e.getAttribute("contenteditable") : null;
      return t != null && t !== "false";
    }
    function ye(e) {
      if (
        (o("WAWebPathfinderEditingStartBinding").noteFocusPress(e),
        !(!(e instanceof PointerEvent) || e.button !== 0))
      ) {
        var t = z(e.target);
        if (
          t != null &&
          (C != null && (window.clearTimeout(C), (C = null)), (v = null), !G(e))
        ) {
          var n = j(t);
          if (n != null) {
            var r = H(t),
              a = Date.now(),
              i = D(
                t,
                n,
                o("WAWebPathfinderScreenName").getCurrentScreenName(),
              ),
              l = o(
                "WAWebPathfinderAccountToken",
              ).getPathfinderCaptureAccountToken();
            ((b = ve()),
              (C = window.setTimeout(function () {
                ((C = null),
                  (v = t),
                  Se(b) &&
                    q({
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
    function Ce(e) {
      !(e instanceof PointerEvent) ||
        e.button !== 0 ||
        (C != null && (window.clearTimeout(C), (C = null)));
    }
    function be() {
      C != null && (window.clearTimeout(C), (C = null));
    }
    function ve() {
      var e = o("WAWebUnifiedSession").UnifiedSessionManager.getSessionId();
      return e !== "" ? e : null;
    }
    function Se(e) {
      return e != null && e === ve();
    }
    function Re() {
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
      (l.getRapidFireSuppressedCount = $),
      (l.commitTargetLongPress = U),
      (l.isMacContextClick = G),
      (l.resolveTapElement = z),
      (l.getAncestorTrackingPath = j),
      (l.handleClick = Q),
      (l.handleDoubleClick = ue),
      (l.handleWheel = fe),
      (l.handleScroll = ge),
      (l.handlePointerDown = ye),
      (l.handlePointerUp = Ce),
      (l.handlePointerCancel = be),
      (l.disposePathfinderUserTouch = Re));
  },
  98,
);
