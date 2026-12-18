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
      C = 0,
      b = null,
      v = null,
      S = null,
      R = 0,
      L = -1 / 0,
      E = 1 / 0,
      k = -1 / 0,
      I = 0,
      T = 0,
      D = -1 / 0,
      x = -1 / 0,
      $ = 0,
      P = 4,
      N = new Array(P).fill(-1),
      M = 0,
      w = -1,
      A = null,
      F = null,
      O = 0,
      B = -1 / 0,
      W = -1,
      q = -1,
      U = !1,
      V = !1,
      H = 4,
      G = null,
      z = null,
      j = 0,
      K = null,
      Q = null,
      X = null,
      Y = null,
      J = 0,
      Z = null;
    function ee(e, t, n, r) {
      (e === void 0 && (e = $t()),
        t === void 0 && (t = self.performance.now()),
        n === void 0 && (n = null),
        r === void 0 && (r = n));
      var o = r != null ? r : 1 / 0;
      de(o, r, n);
      var a = ne(e, t, o) && !re(r, n) ? v : null;
      return (ye(o), Ce(o, n), a);
    }
    function te() {
      var e = self.performance.now();
      return (
        b != null ||
        (v != null && S === $t() && e - R <= h) ||
        (x >= B && e - D <= h)
      );
    }
    function ne(e, t, n) {
      return S === e && le(n) && t - R <= h;
    }
    function re(e, t) {
      return se(e, t) || oe(e, t);
    }
    function oe(e, t) {
      if (t == null) return !1;
      var n = e != null ? e : t;
      return (!U && ie(n, t, W, q)) || ae(n, t);
    }
    function ae(e, t) {
      var n = G,
        r = z;
      if (n == null || r == null) return !1;
      for (var o = 0; o < H; o++) if (ie(e, t, n[o], r[o])) return !0;
      return !1;
    }
    function ie(e, t, n, r) {
      return r >= 0 && e <= r && t >= n;
    }
    function le(e) {
      return L < e && e <= E;
    }
    function se(e, t) {
      if (t == null) return !1;
      var n = e != null ? e : t;
      if (n <= w) return !0;
      for (var r = 0; r < P; r++) {
        var o = N[r];
        if (o >= n && o <= t) return !0;
      }
      return !1;
    }
    function ue(e) {
      k = Math.max(k, e);
      var t = b,
        n = t != null ? t.lastClickInputOrder : T;
      $ > n && ce(e);
    }
    function ce(e) {
      if (A != null && $ === O && !te()) {
        (W < 0 && (W = e), (q = e));
        return;
      }
      ((w = Math.max(w, N[M])), (N[M] = e), (M = (M + 1) % P));
    }
    function de(e, t, n) {
      var r = b;
      if (r != null) {
        if (r.afterSequence >= e) {
          pe(r, e);
          return;
        }
        if (!me(r, t, n)) {
          (window.clearTimeout(r.timer),
            (b = null),
            o("WAWebPathfinderCrashLog").deferCrashTraceFlush(!0));
          try {
            rt(r, r.repeatCount);
          } finally {
            o("WAWebPathfinderCrashLog").deferCrashTraceFlush(!1);
          }
        }
      }
    }
    function me(e, t, n) {
      return o("WAWebPathfinderLogger").hasPathfinderEventCapRoom(
        e.displacedTap != null ? 3 : 2,
      )
        ? se(t, n)
        : ($e(), !0);
    }
    function pe(e, t) {
      var n = e.displacedTap;
      n != null && n.afterSequence < t && he();
    }
    function _e() {
      $ = ++I;
    }
    function fe(e) {
      (ye(e), Ce(e, e));
      var t = b;
      t != null && t.afterSequence < e && (t.isTriggerless = !0);
    }
    function ge() {
      he();
    }
    function he() {
      ((v = null), (S = null));
    }
    function ye(e) {
      L < e && he();
    }
    function Ce(e, t) {
      !U && W >= 0 && (t != null ? t : e) >= W && (V = !0);
    }
    function be() {
      (Q != null && (X = $t()), ve());
    }
    function ve() {
      A != null && (F = $t());
    }
    function Se() {
      b != null &&
        ((b.heldBackSurface = o(
          "WAWebPathfinderHeldBackSurface",
        ).HeldBackSurface.SCREEN_LOCK),
        (b.lastClickHeldBackSurface = o(
          "WAWebPathfinderHeldBackSurface",
        ).HeldBackSurface.SCREEN_LOCK),
        (b.doubleTapHeldBackSurface = o(
          "WAWebPathfinderHeldBackSurface",
        ).HeldBackSurface.SCREEN_LOCK));
    }
    function Re(e, t, n) {
      var r, a;
      return (r =
        (a = o("WAWebPathfinderHeldBackSurface").captureHeldBackSurface(e)) !=
        null
          ? a
          : Le(t)) != null
        ? r
        : n || o("WAWebPathfinderHeldBackSurface").isInsideHeldTapElement(e)
          ? o("WAWebPathfinderHeldBackSurface").HeldBackSurface.SCREEN_LOCK
          : null;
    }
    function Le(e) {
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
    function Ee() {
      return J;
    }
    function ke(e) {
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
      if (!Pt(m) || Ie(l, d)) {
        De(i, null, m, r, a, n);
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
      De(i, g && !s ? f : null, m, r, a, n);
    }
    function Ie(e, t) {
      if (e != null || Te(t)) return !0;
      var n = o("WAWebPathfinderScreenName").getCurrentScreenName();
      return (
        (n !== t && Te(n)) ||
        o("WAWebPathfinderHeldBackScreen").claimedLeavingVerdict(n) != null
      );
    }
    function Te(e) {
      return (
        o("WAWebPathfinderHeldBackSurface").isHeldBackScreen(e) ||
        o("WAWebPathfinderHeldBackSurface").captureHeldBackScreen(e) != null
      );
    }
    function De(e, t, n, r, o, a) {
      xe(e) &&
        ((L = a),
        (E = 1 / 0),
        (v = t),
        (S = t != null ? n : null),
        (R = r),
        (T = o));
    }
    function xe(e) {
      return e === "TAP" || e === "DOUBLE_TAP";
    }
    function $e() {
      (he(), b != null && (b.isTriggerless = !0));
    }
    var Pe = { UP: 1, DOWN: 2, LEFT: 3, RIGHT: 4 };
    function Ne(e) {
      var t = Math.abs(e.deltaX),
        n = Math.abs(e.deltaY);
      return t === 0 && n === 0
        ? null
        : n >= t
          ? e.deltaY > 0
            ? Pe.DOWN
            : Pe.UP
          : e.deltaX > 0
            ? Pe.RIGHT
            : Pe.LEFT;
    }
    function Me(e, t, n, r) {
      o("WAWebPathfinderLogger").emitPathfinderEvent({
        eventType: "SCROLL",
        heldBackSurface: e,
        screenName: t,
        timestampMs: n,
        gestureDirection: r,
      });
    }
    function we(e) {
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
    function Ae(e, t) {
      var n = qe(e);
      n != null &&
        we({
          trackingId: n,
          targetType: Oe(e),
          timestampMs: Date.now(),
          pressKind: t,
          heldBackSurface: Re(
            e,
            o("WAWebPathfinderScreenName").getCurrentScreenName(),
            o("WAWebPathfinderHeldBackSurface").isHeldBackTapTrackingId(n),
          ),
          listItemIndex: He(e),
        });
    }
    function Fe(e) {
      var t;
      return (t = e.getAttribute("data-testid")) != null
        ? t
        : e.getAttribute("testid");
    }
    function Oe(e) {
      return e.tagName.toLowerCase();
    }
    function Be(e) {
      return (
        e.button === y &&
        e.ctrlKey &&
        o("WAWebUA").UA.os === o("WAWebUA").OS_TYPE.MAC
      );
    }
    function We(t) {
      if (t instanceof HTMLElement) return t;
      if (!(t instanceof Element) || !r("justknobx")._("8301")) return null;
      for (var n = t, o = 0; n != null && o < e; ) {
        if (n instanceof HTMLElement) return n;
        ((n = n.parentElement), o++);
      }
      return null;
    }
    function qe(t) {
      for (var n = t, r = 0, a = []; n instanceof HTMLElement && r < e; ) {
        var i = Fe(n);
        if (i != null) {
          if (o("WAWebPathfinderPIIFilter").hasUnsafePathfinderTrackingId(i))
            return null;
          i !== "" && a.push(Ue(i));
        }
        ((n = n.parentElement), r++);
      }
      return Ve(a);
    }
    function Ue(e) {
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
    function Ve(e) {
      for (var t = "", n = e.length - 1; n >= 0; n--) {
        var r = e[n];
        s.test(r) || (t = t === "" ? r : t + "/" + r);
      }
      return t !== "" ? t : e.length > 0 ? u : null;
    }
    function He(e) {
      var t,
        n = (t = e.closest(d)) == null ? void 0 : t.getAttribute(c);
      return n != null && m.test(n) ? Number(n) : null;
    }
    function Ge(e) {
      var t = qe(e);
      return o("WAWebPathfinderHeldBackSurface").getHeldBackTapIdHold(t) ===
        "untracked_menu_item"
        ? null
        : t;
    }
    function ze(e) {
      if (!Ke(e)) {
        ((D = self.performance.now()), (x = k));
        var t = We(e.target);
        if (!ut(e, t)) {
          if (t == null) {
            et();
            return;
          }
          var n = qe(t);
          if (n == null) {
            et();
            return;
          }
          je(e, t, n);
        }
      }
    }
    function je(e, t, n) {
      var r = o("WAWebPathfinderHeldBackSurface").getHeldBackTapIdHold(n);
      if (r === "untracked_menu_item") {
        tt();
        return;
      }
      Xe(e, t, n, r != null);
    }
    function Ke(e) {
      return Qe(e) || (e instanceof MouseEvent && Be(e));
    }
    function Qe(e) {
      var t,
        n = (t = b) == null ? void 0 : t.lastClickEvent;
      return !e.isTrusted && n != null && n.isTrusted && n.eventPhase !== C;
    }
    function Xe(e, t, n, r) {
      var a,
        i,
        l,
        s,
        u = Date.now(),
        c = self.performance.now(),
        d = $t(),
        m = o("WAWebPathfinderScreenName").getCurrentScreenName(),
        p = Re(t, m, r),
        f = He(t);
      if (!Ze(t, n, d, e, u, c, m, p, f)) {
        var g = at(t, d),
          h = it(t, d, u),
          y = {
            timer: 0,
            target: t,
            trackingId: n,
            targetType: Oe(t),
            timestampMs: u,
            lastClickAtMs: u,
            firstClickAtPerfMs: c,
            lastClickAtPerfMs: c,
            lastClickInputOrder: ++I,
            lastClickEvent: e,
            lastClickScreenName: m,
            lastClickHeldBackSurface: p,
            isLastClickNative: _t(e),
            areLastTwoClicksNative: !1,
            heldBackSurface: p,
            heldBackSurfaceBeforeLastClick: null,
            heldBackSurfaceBeforeLastTwoClicks: null,
            isTriggerless: !1,
            afterSequence: k,
            lastClickAfterSequence: k,
            doubleTapAfterSequence:
              (a = h == null ? void 0 : h.lastClickAfterSequence) != null
                ? a
                : k,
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
        (Ye(y, e), (b = y), Je(y, _));
      }
    }
    function Ye(e, t) {
      if (
        !(q < 0 || A !== e.trackingId || F !== e.sessionId || $ !== O || !_t(t))
      ) {
        if (((D = -1 / 0), (A = null), V)) {
          e.isTriggerless = !0;
          return;
        }
        ((e.afterSequence = B), (e.lastClickAfterSequence = B), (U = !0));
      }
    }
    function Je(e, t) {
      var n = e.repeatCount,
        r = window.setTimeout(function () {
          if (!(b !== e || e.timer !== r)) {
            var t = Math.min(
              _,
              e.lastClickAtPerfMs + _ - self.performance.now(),
            );
            if (e.repeatCount !== n && t > 0) {
              Je(e, t);
              return;
            }
            ((b = null), rt(e, e.repeatCount));
          }
        }, t);
      e.timer = r;
    }
    function Ze(e, t, n, r, a, i, l, s, u) {
      var c,
        d = b;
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
          (d.lastClickInputOrder = ++I),
          (d.lastClickEvent = r),
          (d.doubleTapAfterSequence = d.lastClickAfterSequence),
          (d.lastClickAfterSequence = k),
          (d.lastClickScreenName = l),
          (d.lastClickHeldBackSurface = s),
          (d.lastClickListItemIndex = u),
          (d.areLastTwoClicksNative = d.isLastClickNative && _t(r)),
          (d.isLastClickNative = _t(r)),
          (d.nativeTimeStamp = r.timeStamp),
          (d.heldBackSurfaceBeforeLastTwoClicks =
            d.heldBackSurfaceBeforeLastClick),
          (d.heldBackSurfaceBeforeLastClick = d.heldBackSurface),
          (c = d.heldBackSurface) != null || (d.heldBackSurface = s),
          (d.canDoubleTap = !0),
          !0);
    }
    function et() {
      ($e(), nt());
    }
    function tt() {
      (nt(), (E = Math.min(E, k)));
    }
    function nt() {
      var e = b;
      e != null &&
        (window.clearTimeout(e.timer), (b = null), rt(e, e.repeatCount));
    }
    function rt(e, t, n) {
      (n === void 0 && (n = e.heldBackSurface),
        ot(e),
        ke({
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
    function ot(e) {
      var t = e.displacedTap;
      t != null && ((e.displacedTap = null), rt(t, t.repeatCount));
    }
    function at(e, t) {
      var n = b;
      return n == null || n.target !== e || n.sessionId === t;
    }
    function it(e, t, n) {
      var r = b;
      return r == null
        ? null
        : (window.clearTimeout(r.timer),
          (b = null),
          lt(r, e, t)
            ? (ot(r), r)
            : (r.target === e || n - r.lastClickAtMs >= p
                ? rt(r, r.repeatCount)
                : st(r),
              null));
    }
    function lt(e, t, n) {
      return e.target === t && e.sessionId === n;
    }
    function st(e) {
      (J++,
        e.repeatCount > 0
          ? rt(e, e.repeatCount - 1, e.heldBackSurfaceBeforeLastClick)
          : ot(e));
    }
    function ut(e, t) {
      var n = dt(e, t);
      return ((Y = null), n || ct(t, e));
    }
    function ct(e, t) {
      var n = b;
      return (
        e != null &&
        n != null &&
        n.target === e &&
        n.nativeTimeStamp === t.timeStamp
      );
    }
    function dt(e, t) {
      return (
        Y != null &&
        e instanceof MouseEvent &&
        e.detail !== 0 &&
        (t == null ? void 0 : t.contains(Y)) === !0
      );
    }
    function mt(e) {
      var t = ht(e),
        n = b;
      t == null ||
        n == null ||
        n.target !== t ||
        !pt(n) ||
        (window.clearTimeout(n.timer), (b = null), gt(n));
    }
    function pt(e) {
      if (e.repeatCount > 0) return e.areLastTwoClicksNative;
      var t = e.displacedTap;
      return (
        t != null &&
        t.accountToken === e.accountToken &&
        t.isLastClickNative &&
        e.isLastClickNative
      );
    }
    function _t(e) {
      return ft(e) && e.detail > 0;
    }
    function ft(e) {
      return e.isTrusted && e instanceof MouseEvent;
    }
    function gt(e) {
      var t,
        n = e.displacedTap;
      (e.repeatCount === 0 &&
        n != null &&
        ((e.displacedTap = null),
        n.repeatCount > 0 &&
          rt(n, n.repeatCount - 1, n.heldBackSurfaceBeforeLastClick)),
        ot(e),
        e.repeatCount >= 2 &&
          rt(e, e.repeatCount - 2, e.heldBackSurfaceBeforeLastTwoClicks),
        ke({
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
    function ht(e) {
      return e.isTrusted ? yt(e) : null;
    }
    function yt(e) {
      var t,
        n = Ct(e);
      return ((t = b) == null ? void 0 : t.canDoubleTap) === !1 ? null : n;
    }
    function Ct(e) {
      return e.timeStamp === Z ? null : ((Z = e.timeStamp), We(e.target));
    }
    function bt(e) {
      if (K == null && e instanceof WheelEvent) {
        var t = Date.now(),
          n = o("WAWebPathfinderScreenName").getCurrentScreenName(),
          r = Ne(e);
        ((K = window.setTimeout(function () {
          K = null;
        }, f)),
          Me(
            o("WAWebPathfinderHeldBackSurface").captureHeldBackSurface(
              e.target,
            ),
            n,
            t,
            r,
          ));
      }
    }
    function vt(e) {
      if (K == null && !St(e == null ? void 0 : e.target)) {
        var t = Date.now(),
          n = o("WAWebPathfinderScreenName").getCurrentScreenName();
        ((K = window.setTimeout(function () {
          K = null;
        }, f)),
          Me(
            o("WAWebPathfinderHeldBackSurface").captureHeldBackSurface(
              e == null ? void 0 : e.target,
            ),
            n,
            t,
          ));
      }
    }
    function St(e) {
      if (e instanceof HTMLInputElement || e instanceof HTMLTextAreaElement)
        return !0;
      var t =
        e instanceof HTMLElement ? e.getAttribute("contenteditable") : null;
      return t != null && t !== "false";
    }
    function Rt(e) {
      if (
        (o("WAWebPathfinderEditingStartBinding").noteFocusPress(e),
        !(!(e instanceof PointerEvent) || e.button !== 0))
      ) {
        Lt();
        var t = We(e.target);
        if (
          t != null &&
          (Q != null && (window.clearTimeout(Q), (Q = null)),
          (Y = null),
          !Be(e))
        ) {
          var n = Ge(t);
          if (n != null) {
            var r = Oe(t),
              a = Date.now(),
              i = Re(
                t,
                o("WAWebPathfinderScreenName").getCurrentScreenName(),
                o("WAWebPathfinderHeldBackSurface").isHeldBackTapTrackingId(n),
              ),
              l = He(t),
              s = o(
                "WAWebPathfinderAccountToken",
              ).getPathfinderCaptureAccountToken();
            ((X = $t()),
              It(n, X),
              (Q = window.setTimeout(function () {
                ((Q = null),
                  (Y = t),
                  Pt(X) &&
                    we({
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
    function Lt() {
      (Et(), Tt(), ($ = ++I));
    }
    function Et() {
      if (!(U || q < 0)) {
        var e = G != null ? G : kt(),
          t = z != null ? z : kt();
        ((G = e), (z = t));
        var n = j;
        ((w = Math.max(w, t[n])), (e[n] = W), (t[n] = q), (j = (n + 1) % H));
      }
    }
    function kt() {
      return new Array(H).fill(-1);
    }
    function It(e, t) {
      ((A = e), (F = t), (O = $), (B = k));
    }
    function Tt() {
      ((A = null), (W = -1), (q = -1), (U = !1), (V = !1));
    }
    function Dt(e) {
      !(e instanceof PointerEvent) ||
        e.button !== 0 ||
        (Q != null && (window.clearTimeout(Q), (Q = null)));
    }
    function xt() {
      Q != null && (window.clearTimeout(Q), (Q = null));
    }
    function $t() {
      var e = o("WAWebUnifiedSession").UnifiedSessionManager.getSessionId();
      return e !== "" ? e : null;
    }
    function Pt(e) {
      return e != null && e === $t();
    }
    function Nt() {
      (he(),
        (R = 0),
        (L = -1 / 0),
        (E = 1 / 0),
        (k = -1 / 0),
        (T = 0),
        (D = -1 / 0),
        (x = -1 / 0),
        ($ = 0),
        N.fill(-1),
        (M = 0),
        (w = -1),
        Tt(),
        (G = null),
        (z = null),
        (j = 0),
        b != null && (window.clearTimeout(b.timer), (b = null)),
        K != null && (window.clearTimeout(K), (K = null)),
        Q != null && (window.clearTimeout(Q), (Q = null)),
        (Y = null),
        (Z = null));
    }
    ((l.consumeLastTapTrackingId = ee),
      (l.noteNavigationStamped = ue),
      (l.noteTapCauseKey = _e),
      (l.spendTapCause = fe),
      (l.discardTapCause = ge),
      (l.continuePendingPressInSession = be),
      (l.withholdPendingPathfinderTap = Se),
      (l.getRapidFireSuppressedCount = Ee),
      (l.commitTargetLongPress = Ae),
      (l.isMacContextClick = Be),
      (l.resolveTapElement = We),
      (l.getAncestorTrackingPath = qe),
      (l.maskChatlistMessageTestId = Ue),
      (l.handleClick = ze),
      (l.handleDoubleClick = mt),
      (l.handleWheel = bt),
      (l.handleScroll = vt),
      (l.handlePointerDown = Rt),
      (l.handlePointerUp = Dt),
      (l.handlePointerCancel = xt),
      (l.disposePathfinderUserTouch = Nt));
  },
  98,
);
