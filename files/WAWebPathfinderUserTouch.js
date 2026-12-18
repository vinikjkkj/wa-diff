__d(
  "WAWebPathfinderUserTouch",
  [
    "WAWebPathfinderAccountToken",
    "WAWebPathfinderCrashLog",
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
      c = "data-chatlist-index",
      d = "[" + c + "]",
      m = /^\d+$/,
      p = 50,
      _ = 550,
      f = 2e3,
      g = 2e3,
      h = 2600,
      y = 0,
      C = null,
      b = null,
      v = null,
      S = 0,
      R = -1 / 0,
      L = 1 / 0,
      E = -1 / 0,
      k = 0,
      I = 0,
      T = -1 / 0,
      D = -1 / 0,
      x = 0,
      $ = 4,
      P = new Array($).fill(-1),
      N = 0,
      M = -1,
      w = null,
      A = null,
      F = 0,
      O = -1 / 0,
      B = -1,
      W = -1,
      q = !1,
      U = !1,
      V = 4,
      H = null,
      G = null,
      z = 0,
      j = null,
      K = null,
      Q = null,
      X = null,
      Y = 0,
      J = null;
    function Z(e, t, n, r) {
      (e === void 0 && (e = Tt()),
        t === void 0 && (t = self.performance.now()),
        n === void 0 && (n = null),
        r === void 0 && (r = n));
      var o = r != null ? r : 1 / 0;
      ce(o, r, n);
      var a = te(e, t, o) && !ne(r, n) ? b : null;
      return (he(o), ye(o, n), a);
    }
    function ee() {
      var e = self.performance.now();
      return (
        C != null ||
        (b != null && v === Tt() && e - S <= h) ||
        (D >= O && e - T <= h)
      );
    }
    function te(e, t, n) {
      return v === e && ie(n) && t - S <= h;
    }
    function ne(e, t) {
      return le(e, t) || re(e, t);
    }
    function re(e, t) {
      if (t == null) return !1;
      var n = e != null ? e : t;
      return (!q && ae(n, t, B, W)) || oe(n, t);
    }
    function oe(e, t) {
      var n = H,
        r = G;
      if (n == null || r == null) return !1;
      for (var o = 0; o < V; o++) if (ae(e, t, n[o], r[o])) return !0;
      return !1;
    }
    function ae(e, t, n, r) {
      return r >= 0 && e <= r && t >= n;
    }
    function ie(e) {
      return R < e && e <= L;
    }
    function le(e, t) {
      if (t == null) return !1;
      var n = e != null ? e : t;
      if (n <= M) return !0;
      for (var r = 0; r < $; r++) {
        var o = P[r];
        if (o >= n && o <= t) return !0;
      }
      return !1;
    }
    function se(e) {
      E = Math.max(E, e);
      var t = C,
        n = t != null ? t.lastClickInputOrder : I;
      x > n && ue(e);
    }
    function ue(e) {
      if (w != null && x === F && !ee()) {
        (B < 0 && (B = e), (W = e));
        return;
      }
      ((M = Math.max(M, P[N])), (P[N] = e), (N = (N + 1) % $));
    }
    function ce(e, t, n) {
      var r = C;
      if (r != null) {
        if (r.afterSequence >= e) {
          me(r, e);
          return;
        }
        if (!de(r, t, n)) {
          (window.clearTimeout(r.timer),
            (C = null),
            o("WAWebPathfinderCrashLog").deferCrashTraceFlush(!0));
          try {
            et(r, r.repeatCount);
          } finally {
            o("WAWebPathfinderCrashLog").deferCrashTraceFlush(!1);
          }
        }
      }
    }
    function de(e, t, n) {
      return o("WAWebPathfinderLogger").hasPathfinderEventCapRoom(
        e.displacedTap != null ? 3 : 2,
      )
        ? le(t, n)
        : (xe(), !0);
    }
    function me(e, t) {
      var n = e.displacedTap;
      n != null && n.afterSequence < t && ge();
    }
    function pe() {
      x = ++k;
    }
    function _e(e) {
      (he(e), ye(e, e));
      var t = C;
      t != null && t.afterSequence < e && (t.isTriggerless = !0);
    }
    function fe() {
      ge();
    }
    function ge() {
      ((b = null), (v = null));
    }
    function he(e) {
      R < e && ge();
    }
    function ye(e, t) {
      !q && B >= 0 && (t != null ? t : e) >= B && (U = !0);
    }
    function Ce() {
      (K != null && (Q = Tt()), be());
    }
    function be() {
      w != null && (A = Tt());
    }
    function ve() {
      C != null &&
        ((C.heldBackSurface = o(
          "WAWebPathfinderHeldBackSurface",
        ).HeldBackSurface.SCREEN_LOCK),
        (C.lastClickHeldBackSurface = o(
          "WAWebPathfinderHeldBackSurface",
        ).HeldBackSurface.SCREEN_LOCK),
        (C.doubleTapHeldBackSurface = o(
          "WAWebPathfinderHeldBackSurface",
        ).HeldBackSurface.SCREEN_LOCK));
    }
    function Se(e, t, n) {
      var r, a;
      return (r =
        (a = o("WAWebPathfinderHeldBackSurface").captureHeldBackSurface(e)) !=
        null
          ? a
          : Re(t)) != null
        ? r
        : n || o("WAWebPathfinderHeldBackSurface").isInsideHeldTapElement(e)
          ? o("WAWebPathfinderHeldBackSurface").HeldBackSurface.SCREEN_LOCK
          : null;
    }
    function Re(e) {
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
    function Le() {
      return Y;
    }
    function Ee(e) {
      var t = e.accountTokenAtCapture,
        n = e.causeAfterSequence,
        r = e.causeAtPerfMs,
        a = e.causeInputOrder,
        i = e.eventType,
        l = e.heldBackSurface,
        s = e.isTriggerless,
        u = e.listItemIndex,
        c = e.repeatCount,
        d = e.screenName,
        m = e.sessionId,
        p = e.targetType,
        _ = e.timestampMs,
        f = e.trackingId;
      if (!Dt(m) || ke(l, d)) {
        Te(i, null, m, r, a, n);
        return;
      }
      var g = o("WAWebPathfinderLogger").emitPathfinderEvent({
        accountTokenAtCapture: t,
        eventType: i,
        debounceCount: c > 0 ? c : void 0,
        heldBackSurface: l,
        listItemIndex: u,
        screenName: d,
        targetTrackingId: f,
        targetType: p,
        timestampMs: _,
      });
      Te(i, g && !s ? f : null, m, r, a, n);
    }
    function ke(e, t) {
      if (e != null || Ie(t)) return !0;
      var n = o("WAWebPathfinderScreenName").getCurrentScreenName();
      return (
        (n !== t && Ie(n)) ||
        o("WAWebPathfinderHeldBackScreen").claimedLeavingVerdict(n) != null
      );
    }
    function Ie(e) {
      return (
        o("WAWebPathfinderHeldBackSurface").isHeldBackScreen(e) ||
        o("WAWebPathfinderHeldBackSurface").captureHeldBackScreen(e) != null
      );
    }
    function Te(e, t, n, r, o, a) {
      De(e) &&
        ((R = a),
        (L = 1 / 0),
        (b = t),
        (v = t != null ? n : null),
        (S = r),
        (I = o));
    }
    function De(e) {
      return e === "TAP" || e === "DOUBLE_TAP";
    }
    function xe() {
      (ge(), C != null && (C.isTriggerless = !0));
    }
    var $e = { UP: 1, DOWN: 2, LEFT: 3, RIGHT: 4 };
    function Pe(e) {
      var t = Math.abs(e.deltaX),
        n = Math.abs(e.deltaY);
      return t === 0 && n === 0
        ? null
        : n >= t
          ? e.deltaY > 0
            ? $e.DOWN
            : $e.UP
          : e.deltaX > 0
            ? $e.RIGHT
            : $e.LEFT;
    }
    function Ne(e, t, n, r) {
      o("WAWebPathfinderLogger").emitPathfinderEvent({
        eventType: "SCROLL",
        heldBackSurface: e,
        screenName: t,
        timestampMs: n,
        gestureDirection: r,
      });
    }
    function Me(e) {
      var t = e.accountTokenAtCapture,
        n = e.heldBackSurface,
        r = e.listItemIndex,
        a = e.pressKind,
        i = e.targetType,
        l = e.timestampMs,
        s = e.trackingId;
      o("WAWebPathfinderLogger").emitPathfinderEvent({
        accountTokenAtCapture: t,
        eventType: "LONG_PRESS",
        heldBackSurface: n,
        listItemIndex: r,
        pressKind: a,
        screenName: o("WAWebPathfinderScreenName").getCurrentScreenName(),
        targetTrackingId: s,
        targetType: i,
        timestampMs: l,
      });
    }
    function we(e, t) {
      var n = We(e);
      n != null &&
        Me({
          trackingId: n,
          targetType: Fe(e),
          timestampMs: Date.now(),
          pressKind: t,
          heldBackSurface: Se(
            e,
            o("WAWebPathfinderScreenName").getCurrentScreenName(),
            o("WAWebPathfinderHeldBackSurface").isHeldBackTapTrackingId(n),
          ),
          listItemIndex: Ve(e),
        });
    }
    function Ae(e) {
      var t;
      return (t = e.getAttribute("data-testid")) != null
        ? t
        : e.getAttribute("testid");
    }
    function Fe(e) {
      return e.tagName.toLowerCase();
    }
    function Oe(e) {
      return (
        e.button === y &&
        e.ctrlKey &&
        o("WAWebUA").UA.os === o("WAWebUA").OS_TYPE.MAC
      );
    }
    function Be(t) {
      if (t instanceof HTMLElement) return t;
      if (!(t instanceof Element) || !r("justknobx")._("8301")) return null;
      for (var n = t, o = 0; n != null && o < e; ) {
        if (n instanceof HTMLElement) return n;
        ((n = n.parentElement), o++);
      }
      return null;
    }
    function We(t) {
      for (var n = t, r = 0, a = []; n instanceof HTMLElement && r < e; ) {
        var i = Ae(n);
        if (i != null) {
          if (o("WAWebPathfinderPIIFilter").hasUnsafePathfinderTrackingId(i))
            return null;
          i !== "" && a.push(qe(i));
        }
        ((n = n.parentElement), r++);
      }
      return Ue(a);
    }
    function qe(e) {
      if (!e.includes("chatlist-")) return e;
      for (
        var t = 0;
        t < o("WAWebPathfinderPIIFilter").CHATLIST_MESSAGE_PREFIXES.length;
        t++
      )
        if (
          e.startsWith(
            o("WAWebPathfinderPIIFilter").CHATLIST_MESSAGE_PREFIXES[t],
          )
        )
          return o("WAWebPathfinderPIIFilter").MASKED_CHATLIST_MESSAGE_TESTIDS[
            t
          ];
      return o("WAWebPathfinderPIIFilter").hasRawChatlistMessageKey(e)
        ? o("WAWebPathfinderPIIFilter").MESSAGE_ID_PLACEHOLDER
        : e;
    }
    function Ue(e) {
      for (var t = "", n = e.length - 1; n >= 0; n--) {
        var r = e[n];
        s.test(r) || (t = t === "" ? r : t + "/" + r);
      }
      return t !== "" ? t : e.length > 0 ? u : null;
    }
    function Ve(e) {
      var t,
        n = (t = e.closest(d)) == null ? void 0 : t.getAttribute(c);
      return n != null && m.test(n) ? Number(n) : null;
    }
    function He(e) {
      var t = We(e);
      return o("WAWebPathfinderHeldBackSurface").getHeldBackTapIdHold(t) ===
        "untracked_menu_item"
        ? null
        : t;
    }
    function Ge(e) {
      if (!(e instanceof MouseEvent && Oe(e))) {
        ((T = self.performance.now()), (D = E));
        var t = Be(e.target);
        if (!it(e, t)) {
          if (t == null) {
            Ye();
            return;
          }
          var n = We(t);
          if (n == null) {
            Ye();
            return;
          }
          ze(e, t, n);
        }
      }
    }
    function ze(e, t, n) {
      var r = o("WAWebPathfinderHeldBackSurface").getHeldBackTapIdHold(n);
      if (r === "untracked_menu_item") {
        Je();
        return;
      }
      je(e, t, n, r != null);
    }
    function je(e, t, n, r) {
      var a,
        i,
        l,
        s,
        u = Date.now(),
        c = self.performance.now(),
        d = Tt(),
        m = o("WAWebPathfinderScreenName").getCurrentScreenName(),
        p = Se(t, m, r),
        f = Ve(t);
      if (!Xe(t, n, d, e, u, c, m, p, f)) {
        var g = nt(t, d),
          h = rt(t, d, u),
          y = {
            timer: 0,
            target: t,
            trackingId: n,
            targetType: Fe(t),
            timestampMs: u,
            lastClickAtMs: u,
            firstClickAtPerfMs: c,
            lastClickAtPerfMs: c,
            lastClickInputOrder: ++k,
            lastClickScreenName: m,
            lastClickHeldBackSurface: p,
            isLastClickNative: dt(e),
            areLastTwoClicksNative: !1,
            heldBackSurface: p,
            heldBackSurfaceBeforeLastClick: null,
            heldBackSurfaceBeforeLastTwoClicks: null,
            isTriggerless: !1,
            afterSequence: E,
            lastClickAfterSequence: E,
            doubleTapAfterSequence:
              (a = h == null ? void 0 : h.lastClickAfterSequence) != null
                ? a
                : E,
            firstNativeTimeStamp: e.timeStamp,
            nativeTimeStamp: e.timeStamp,
            repeatCount: 0,
            accountToken: o(
              "WAWebPathfinderAccountToken",
            ).getPathfinderCaptureAccountToken(),
            sessionId: d,
            screenName: m,
            doubleTapScreenName: h != null ? h.lastClickScreenName : m,
            doubleTapHeldBackSurface:
              (i = h == null ? void 0 : h.lastClickHeldBackSurface) != null
                ? i
                : p,
            doubleTapTimestampMs:
              (l = h == null ? void 0 : h.lastClickAtMs) != null ? l : u,
            doubleTapAtPerfMs:
              (s = h == null ? void 0 : h.lastClickAtPerfMs) != null ? s : c,
            canDoubleTap: g,
            displacedTap: h,
            listItemIndex: f,
            lastClickListItemIndex: f,
            doubleTapListItemIndex: h != null ? h.lastClickListItemIndex : f,
          };
        (Ke(y, e), (C = y), Qe(y, _));
      }
    }
    function Ke(e, t) {
      if (
        !(W < 0 || w !== e.trackingId || A !== e.sessionId || x !== F || !dt(t))
      ) {
        if (((T = -1 / 0), (w = null), U)) {
          e.isTriggerless = !0;
          return;
        }
        ((e.afterSequence = O), (e.lastClickAfterSequence = O), (q = !0));
      }
    }
    function Qe(e, t) {
      var n = e.repeatCount,
        r = window.setTimeout(function () {
          if (!(C !== e || e.timer !== r)) {
            var t = Math.min(
              _,
              e.lastClickAtPerfMs + _ - self.performance.now(),
            );
            if (e.repeatCount !== n && t > 0) {
              Qe(e, t);
              return;
            }
            ((C = null), et(e, e.repeatCount));
          }
        }, t);
      e.timer = r;
    }
    function Xe(e, t, n, r, a, i, l, s, u) {
      var c,
        d = C;
      return d == null ||
        d.target !== e ||
        d.trackingId !== t ||
        d.sessionId !== n ||
        d.accountToken !==
          o("WAWebPathfinderAccountToken").getPathfinderCaptureAccountToken() ||
        d.listItemIndex !== u ||
        i - d.firstClickAtPerfMs >= _ ||
        r.timeStamp - d.firstNativeTimeStamp >= _
        ? !1
        : (d.repeatCount++,
          (d.doubleTapTimestampMs = d.lastClickAtMs),
          (d.doubleTapAtPerfMs = d.lastClickAtPerfMs),
          (d.doubleTapScreenName = d.lastClickScreenName),
          (d.doubleTapHeldBackSurface = d.lastClickHeldBackSurface),
          (d.doubleTapListItemIndex = d.lastClickListItemIndex),
          (d.lastClickAtMs = a),
          (d.lastClickAtPerfMs = i),
          (d.lastClickInputOrder = ++k),
          (d.doubleTapAfterSequence = d.lastClickAfterSequence),
          (d.lastClickAfterSequence = E),
          (d.lastClickScreenName = l),
          (d.lastClickHeldBackSurface = s),
          (d.lastClickListItemIndex = u),
          (d.areLastTwoClicksNative = d.isLastClickNative && dt(r)),
          (d.isLastClickNative = dt(r)),
          (d.nativeTimeStamp = r.timeStamp),
          (d.heldBackSurfaceBeforeLastTwoClicks =
            d.heldBackSurfaceBeforeLastClick),
          (d.heldBackSurfaceBeforeLastClick = d.heldBackSurface),
          (c = d.heldBackSurface) != null || (d.heldBackSurface = s),
          (d.canDoubleTap = !0),
          !0);
    }
    function Ye() {
      (xe(), Ze());
    }
    function Je() {
      (Ze(), (L = Math.min(L, E)));
    }
    function Ze() {
      var e = C;
      e != null &&
        (window.clearTimeout(e.timer), (C = null), et(e, e.repeatCount));
    }
    function et(e, t, n) {
      (n === void 0 && (n = e.heldBackSurface),
        tt(e),
        Ee({
          accountTokenAtCapture: e.accountToken,
          causeAtPerfMs: e.firstClickAtPerfMs,
          causeAfterSequence: e.afterSequence,
          causeInputOrder: e.lastClickInputOrder,
          repeatCount: t,
          eventType: "TAP",
          heldBackSurface: n,
          isTriggerless: e.isTriggerless,
          listItemIndex: e.listItemIndex,
          screenName: e.screenName,
          sessionId: e.sessionId,
          targetType: e.targetType,
          timestampMs: e.timestampMs,
          trackingId: e.trackingId,
        }));
    }
    function tt(e) {
      var t = e.displacedTap;
      t != null && ((e.displacedTap = null), et(t, t.repeatCount));
    }
    function nt(e, t) {
      var n = C;
      return n == null || n.target !== e || n.sessionId === t;
    }
    function rt(e, t, n) {
      var r = C;
      return r == null
        ? null
        : (window.clearTimeout(r.timer),
          (C = null),
          ot(r, e, t)
            ? (tt(r), r)
            : (r.target === e || n - r.lastClickAtMs >= p
                ? et(r, r.repeatCount)
                : at(r),
              null));
    }
    function ot(e, t, n) {
      return e.target === t && e.sessionId === n;
    }
    function at(e) {
      (Y++,
        e.repeatCount > 0
          ? et(e, e.repeatCount - 1, e.heldBackSurfaceBeforeLastClick)
          : tt(e));
    }
    function it(e, t) {
      var n = st(e, t);
      return ((X = null), n || lt(t, e));
    }
    function lt(e, t) {
      var n = C;
      return (
        e != null &&
        n != null &&
        n.target === e &&
        n.nativeTimeStamp === t.timeStamp
      );
    }
    function st(e, t) {
      return (
        X != null &&
        e instanceof MouseEvent &&
        e.detail !== 0 &&
        (t == null ? void 0 : t.contains(X)) === !0
      );
    }
    function ut(e) {
      var t = _t(e),
        n = C;
      t == null ||
        n == null ||
        n.target !== t ||
        !ct(n) ||
        (window.clearTimeout(n.timer), (C = null), pt(n));
    }
    function ct(e) {
      if (e.repeatCount > 0) return e.areLastTwoClicksNative;
      var t = e.displacedTap;
      return (
        t != null &&
        t.accountToken === e.accountToken &&
        t.isLastClickNative &&
        e.isLastClickNative
      );
    }
    function dt(e) {
      return mt(e) && e.detail > 0;
    }
    function mt(e) {
      return e.isTrusted && e instanceof MouseEvent;
    }
    function pt(e) {
      var t,
        n = e.displacedTap;
      (e.repeatCount === 0 &&
        n != null &&
        ((e.displacedTap = null),
        n.repeatCount > 0 &&
          et(n, n.repeatCount - 1, n.heldBackSurfaceBeforeLastClick)),
        tt(e),
        e.repeatCount >= 2 &&
          et(e, e.repeatCount - 2, e.heldBackSurfaceBeforeLastTwoClicks),
        Ee({
          accountTokenAtCapture: e.accountToken,
          causeAtPerfMs: e.doubleTapAtPerfMs,
          causeAfterSequence: e.doubleTapAfterSequence,
          causeInputOrder: e.lastClickInputOrder,
          repeatCount: 0,
          eventType: "DOUBLE_TAP",
          heldBackSurface:
            (t = e.doubleTapHeldBackSurface) != null
              ? t
              : e.lastClickHeldBackSurface,
          isTriggerless: e.isTriggerless,
          listItemIndex: e.doubleTapListItemIndex,
          screenName: e.doubleTapScreenName,
          sessionId: e.sessionId,
          targetType: e.targetType,
          timestampMs: e.doubleTapTimestampMs,
          trackingId: e.trackingId,
        }));
    }
    function _t(e) {
      return e.isTrusted ? ft(e) : null;
    }
    function ft(e) {
      var t,
        n = gt(e);
      return ((t = C) == null ? void 0 : t.canDoubleTap) === !1 ? null : n;
    }
    function gt(e) {
      return e.timeStamp === J ? null : ((J = e.timeStamp), Be(e.target));
    }
    function ht(e) {
      if (j == null && e instanceof WheelEvent) {
        var t = Date.now(),
          n = o("WAWebPathfinderScreenName").getCurrentScreenName(),
          r = Pe(e);
        ((j = window.setTimeout(function () {
          j = null;
        }, f)),
          Ne(
            o("WAWebPathfinderHeldBackSurface").captureHeldBackSurface(
              e.target,
            ),
            n,
            t,
            r,
          ));
      }
    }
    function yt(e) {
      if (j == null && !Ct(e == null ? void 0 : e.target)) {
        var t = Date.now(),
          n = o("WAWebPathfinderScreenName").getCurrentScreenName();
        ((j = window.setTimeout(function () {
          j = null;
        }, f)),
          Ne(
            o("WAWebPathfinderHeldBackSurface").captureHeldBackSurface(
              e == null ? void 0 : e.target,
            ),
            n,
            t,
          ));
      }
    }
    function Ct(e) {
      if (e instanceof HTMLInputElement || e instanceof HTMLTextAreaElement)
        return !0;
      var t =
        e instanceof HTMLElement ? e.getAttribute("contenteditable") : null;
      return t != null && t !== "false";
    }
    function bt(e) {
      if (
        (o("WAWebPathfinderEditingStartBinding").noteFocusPress(e),
        !(!(e instanceof PointerEvent) || e.button !== 0))
      ) {
        vt();
        var t = Be(e.target);
        if (
          t != null &&
          (K != null && (window.clearTimeout(K), (K = null)),
          (X = null),
          !Oe(e))
        ) {
          var n = He(t);
          if (n != null) {
            var r = Fe(t),
              a = Date.now(),
              i = Se(
                t,
                o("WAWebPathfinderScreenName").getCurrentScreenName(),
                o("WAWebPathfinderHeldBackSurface").isHeldBackTapTrackingId(n),
              ),
              l = Ve(t),
              s = o(
                "WAWebPathfinderAccountToken",
              ).getPathfinderCaptureAccountToken();
            ((Q = Tt()),
              Lt(n, Q),
              (K = window.setTimeout(function () {
                ((K = null),
                  (X = t),
                  Dt(Q) &&
                    Me({
                      trackingId: n,
                      targetType: r,
                      timestampMs: a,
                      pressKind: "long_hold",
                      heldBackSurface: i,
                      listItemIndex: l,
                      accountTokenAtCapture: s,
                    }));
              }, g)));
          }
        }
      }
    }
    function vt() {
      (St(), Et(), (x = ++k));
    }
    function St() {
      if (!(q || W < 0)) {
        var e = H != null ? H : Rt(),
          t = G != null ? G : Rt();
        ((H = e), (G = t));
        var n = z;
        ((M = Math.max(M, t[n])), (e[n] = B), (t[n] = W), (z = (n + 1) % V));
      }
    }
    function Rt() {
      return new Array(V).fill(-1);
    }
    function Lt(e, t) {
      ((w = e), (A = t), (F = x), (O = E));
    }
    function Et() {
      ((w = null), (B = -1), (W = -1), (q = !1), (U = !1));
    }
    function kt(e) {
      !(e instanceof PointerEvent) ||
        e.button !== 0 ||
        (K != null && (window.clearTimeout(K), (K = null)));
    }
    function It() {
      K != null && (window.clearTimeout(K), (K = null));
    }
    function Tt() {
      var e = o("WAWebUnifiedSession").UnifiedSessionManager.getSessionId();
      return e !== "" ? e : null;
    }
    function Dt(e) {
      return e != null && e === Tt();
    }
    function xt() {
      (ge(),
        (S = 0),
        (R = -1 / 0),
        (L = 1 / 0),
        (E = -1 / 0),
        (I = 0),
        (T = -1 / 0),
        (D = -1 / 0),
        (x = 0),
        P.fill(-1),
        (N = 0),
        (M = -1),
        Et(),
        (H = null),
        (G = null),
        (z = 0),
        C != null && (window.clearTimeout(C.timer), (C = null)),
        j != null && (window.clearTimeout(j), (j = null)),
        K != null && (window.clearTimeout(K), (K = null)),
        (X = null),
        (J = null));
    }
    ((l.consumeLastTapTrackingId = Z),
      (l.noteNavigationStamped = se),
      (l.noteTapCauseKey = pe),
      (l.spendTapCause = _e),
      (l.discardTapCause = fe),
      (l.continuePendingPressInSession = Ce),
      (l.withholdPendingPathfinderTap = ve),
      (l.getRapidFireSuppressedCount = Le),
      (l.commitTargetLongPress = we),
      (l.isMacContextClick = Oe),
      (l.resolveTapElement = Be),
      (l.getAncestorTrackingPath = We),
      (l.maskChatlistMessageTestId = qe),
      (l.handleClick = Ge),
      (l.handleDoubleClick = ut),
      (l.handleWheel = ht),
      (l.handleScroll = yt),
      (l.handlePointerDown = bt),
      (l.handlePointerUp = kt),
      (l.handlePointerCancel = It),
      (l.disposePathfinderUserTouch = xt));
  },
  98,
);
