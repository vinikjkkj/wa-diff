__d(
  "WAWebPowerAdminHubJoinRequestsPrefetch",
  [
    "WASemaphore",
    "WAWebGroupAdminPendingRequestsAction",
    "WAWebPowerAdminHubJoinRequestsRefreshes",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 50,
      s = 4,
      u = 500,
      c = 429,
      d = new (o("WASemaphore").Semaphore)(s),
      m = new Set(),
      p = e;
    async function _(e, t) {
      await Promise.all(
        e
          .filter(function (e) {
            return !m.has(e.id.toString());
          })
          .map(function (e) {
            return f(e, t);
          }),
      );
    }
    async function f(e, t) {
      var n = await d.acquire();
      try {
        var r = e.id.toString();
        if (t.aborted || p === 0 || m.has(r)) return;
        (p--, m.add(r));
        var a = o(
          "WAWebGroupAdminPendingRequestsAction",
        ).refreshGroupPendingRequestsWithResult(e.id);
        (o("WAWebPowerAdminHubJoinRequestsRefreshes").trackJoinRequestsFetch(
          e.id,
          a,
        ),
          g(await a) && m.delete(r));
      } finally {
        n.release();
      }
    }
    function g(e) {
      if (e.status === "confirmed") return !1;
      var t = e.error,
        n = t.kind,
        r = t.status;
      return n === "unknown" || r === c || (r != null ? r : 0) >= u;
    }
    ((l.MAX_PREFETCHED_GROUPS_PER_SESSION = e),
      (l.PREFETCH_CONCURRENCY = s),
      (l.prefetchJoinRequests = _));
  },
  98,
);
