__d(
  "WAWebRestoreChunkSortBatch",
  [
    "WALogger",
    "WAWebChatListLockedRowGuard",
    "WAWebChatLockChangeSort",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = 1e3,
      u = new WeakSet(),
      c = null,
      d = 0,
      m = 0,
      p = 0,
      _ = null,
      f = !1;
    async function g(e, t, n) {
      if (
        (v(n),
        !t.some(function (e) {
          var t = e.id;
          return n.get(t) != null;
        }))
      ) {
        await e();
        return;
      }
      var r = !0;
      function o() {
        r && ((r = !1), d--, d === 0 && (C(), b()));
      }
      ((c = n), d++);
      var a = self.setTimeout(o, s);
      try {
        await e();
      } finally {
        (self.clearTimeout(a), o());
      }
    }
    function h(e) {
      return self.document == null || (v(e), d === 0 || e !== c)
        ? !1
        : (m++, _ != null || (_ = self.requestAnimationFrame(y)), !0);
    }
    function y() {
      ((_ = null), b());
    }
    function C() {
      _ != null && (self.cancelAnimationFrame(_), (_ = null));
    }
    function b() {
      var t = c,
        n = m;
      if (!(t == null || n === p))
        try {
          (t.sort(), (p = n), (f = !1));
        } catch (t) {
          (o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[restore-chunk-sort-batch] batched sort failed",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("restore-chunk-sort-batch-sort-failed"),
            f || ((f = !0), _ != null || (_ = self.requestAnimationFrame(y))));
        }
    }
    function v(e) {
      self.document == null ||
        u.has(e) ||
        (u.add(e), o("WAWebChatLockChangeSort").sortOnLockChange(e, S));
    }
    function S(e) {
      return d === 0 || e !== c ? !1 : ((p = m), C(), !0);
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
      (l.runWithBatchedChatSort = g),
      (l.deferSort = h),
      (l.refreshListOnLockChange = v));
  },
  98,
);
