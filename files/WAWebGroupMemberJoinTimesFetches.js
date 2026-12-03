__d(
  "WAWebGroupMemberJoinTimesFetches",
  [],
  function (t, n, r, o, a, i) {
    var e = "2026-08",
      l = Date.parse(e + "-01T00:00:00Z") / 1e3,
      s = Date.parse(e + "-15T12:00:00Z") / 1e3,
      u = new WeakSet(),
      c = new WeakSet(),
      d = new WeakSet(),
      m = new Set();
    function p(e) {
      (u.add(e),
        m.forEach(function (e) {
          return e();
        }));
    }
    function _(e) {
      (d.add(e),
        m.forEach(function (e) {
          return e();
        }));
    }
    function f(e) {
      return e != null && u.has(e);
    }
    function g(e) {
      return e != null && !u.has(e) && !d.has(e);
    }
    function h(e, t) {
      (t ? (c.add(e), d.delete(e)) : c.delete(e),
        m.forEach(function (e) {
          return e();
        }));
    }
    function y(e) {
      return e != null && c.has(e);
    }
    function C(e) {
      return (
        m.add(e),
        function () {
          m.delete(e);
        }
      );
    }
    ((i.JOIN_TIMES_RECORDED_SINCE = l),
      (i.JOIN_TIMES_RECORDED_MONTH = s),
      (i.markGroupMemberJoinTimesFetched = p),
      (i.markGroupMemberJoinTimesFetchFailed = _),
      (i.didFetchGroupMemberJoinTimes = f),
      (i.isGroupMemberJoinTimesFetchPending = g),
      (i.markGroupMemberJoinTimesFetching = h),
      (i.isFetchingGroupMemberJoinTimes = y),
      (i.subscribeToGroupMemberJoinTimesFetches = C));
  },
  66,
);
