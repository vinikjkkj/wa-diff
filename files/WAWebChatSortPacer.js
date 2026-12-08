__d(
  "WAWebChatSortPacer",
  [
    "WALogger",
    "WAWebChatListLockedRowGuard",
    "WAWebChatLockChangeSort",
    "WAWebCmd",
    "cr:34806",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = (e = n("cr:34806")) != null ? e : null,
      c = 200,
      d = 6e4,
      m = self.performance.now(),
      p = new Set(),
      _ = new Set(),
      f = new Set(),
      g = self.document != null && !o("WAWebCmd").Cmd.isOfflineDeliveryEnd,
      h = null,
      y = null,
      C = null;
    (g &&
      (o("WAWebCmd").Cmd.on("offline_delivery_end_from_bridge", M),
      o("WAWebCmd").Cmd.on("logout_from_bridge", $),
      document.addEventListener("visibilitychange", T),
      (C = self.setTimeout(M, d))),
      self.document != null && (u == null || u.watchReconnectResumes(w)));
    function b(e) {
      g && !p.has(e) && S(e);
    }
    function v(e) {
      return (
        g && D() && M(),
        g ? (p.has(e) ? (_.add(e), L(), !0) : (S(e), !1)) : !1
      );
    }
    function S(e) {
      (p.add(e), o("WAWebChatLockChangeSort").sortOnLockChange(e, R));
    }
    function R(e) {
      return g
        ? (_.delete(e), f.delete(e), _.size === 0 && (x(), P()), D() && M(), !0)
        : !1;
    }
    function L() {
      h == null && (h = self.setTimeout(E, c));
    }
    function E() {
      ((h = null), _.size > 0 && y == null && (y = self.setTimeout(k, 0)), N());
    }
    function k() {
      y = null;
      var e = Array.from(_);
      (_.clear(),
        e.forEach(function (e) {
          I(e) || f.has(e) ? f.delete(e) : (f.add(e), _.add(e));
        }),
        _.size > 0 && L(),
        N());
    }
    function I(e) {
      try {
        return (e.sort(), !0);
      } catch (e) {
        return (
          o("WALogger")
            .ERROR(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[chat-sort-pacer] paced sort failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("chat-sort-pacer-flush-failed"),
          !1
        );
      }
    }
    function T() {
      D()
        ? M()
        : document.visibilityState === "visible" && h != null && (x(), E());
    }
    function D() {
      return self.performance.now() - m >= d;
    }
    function x() {
      h != null && (self.clearTimeout(h), (h = null));
    }
    function $() {
      (_.clear(), f.clear(), x(), P(), M(), N());
    }
    function P() {
      y != null && (self.clearTimeout(y), (y = null));
    }
    function N() {
      !g &&
        h == null &&
        y == null &&
        o("WAWebCmd").Cmd.off("logout_from_bridge", $);
    }
    function M() {
      g &&
        ((g = !1),
        o("WAWebCmd").Cmd.off("offline_delivery_end_from_bridge", M),
        N(),
        document.removeEventListener("visibilitychange", T),
        C != null && (self.clearTimeout(C), (C = null)),
        h != null && (x(), E()));
    }
    function w() {
      (g && D() && M(),
        !g &&
          ((g = !0),
          (m = self.performance.now()),
          o("WAWebCmd").Cmd.on("offline_delivery_end_from_bridge", M),
          o("WAWebCmd").Cmd.on("logout_from_bridge", $),
          document.addEventListener("visibilitychange", T),
          (C = self.setTimeout(M, d))));
    }
    ((l.createLockedRowGuard = o(
      "WAWebChatListLockedRowGuard",
    ).createLockedRowGuard),
      (l.noteSortListenerAttached = o(
        "WAWebChatLockChangeSort",
      ).noteSortListenerAttached),
      (l.noteSortListenerDetached = o(
        "WAWebChatLockChangeSort",
      ).noteSortListenerDetached),
      (l.watchCollection = b),
      (l.deferSort = v));
  },
  98,
);
