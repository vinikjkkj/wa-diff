__d(
  "MWCMFolderIndexReads",
  ["I64", "LSIntEnum", "ReQL"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e, s;
    function u(t, n) {
      var r = t.getKeyRange(n);
      return (e || (e = o("I64"))).equal(
        n,
        (s || (s = o("LSIntEnum"))).ofNumber(-36),
      )
        ? o("ReQL").union(
            r,
            t.getKeyRange((s || (s = o("LSIntEnum"))).ofNumber(-35)),
          )
        : r;
    }
    function c(e, t) {
      return u(
        o("ReQL").fromTableDescending(
          e.tables.threads.index("parentThreadKeyLastActivityTimestampMs"),
        ),
        t,
      );
    }
    function d(e, t) {
      return o("ReQL")
        .fromTableDescending(
          e.tables.threads.index("parentThreadKeyLastActivityTimestampMs"),
          [],
        )
        .getKeyRange(t);
    }
    function m(e, t) {
      return o("ReQL")
        .fromTableDescending(
          e.tables.threads.index(
            "secondaryParentThreadKeyLastActivityTimestampMs",
          ),
        )
        .getKeyRange(t);
    }
    function p(t, n, r) {
      return o("ReQL").union(
        c(t, n).map(function (e) {
          return r(e, !1);
        }),
        m(t, n)
          .filter(function (t) {
            return !(e || (e = o("I64"))).equal(t.parentThreadKey, n);
          })
          .map(function (e) {
            return r(e, !0);
          }),
      );
    }
    function _(e, t) {
      return o("ReQL")
        .fromTableAscending(
          e.tables.threads.index("parentThreadKeyLastActivityTimestampMs"),
        )
        .getKeyRange(t);
    }
    function f(e) {
      return o("ReQL").fromTableAscending(
        e.tables.pinned_threads.index("pinnedTimestamp"),
      );
    }
    function g(t, n, r, a) {
      if (r != null) {
        var i = u(
            o("ReQL").fromTableDescending(
              t.tables.threads.index("parentThreadKeyLastActivityTimestampMs"),
              a,
            ),
            n,
          ).bounds({ gt: o("ReQL").key((e || (e = o("I64"))).zero) }),
          l = r.minLastActivityTimestampMs,
          s = r.maxLastActivityTimestampMs,
          c =
            !(e || (e = o("I64"))).equal(l, (e || (e = o("I64"))).zero) &&
            !(e || (e = o("I64"))).equal(l, (e || (e = o("I64"))).one)
              ? l
              : void 0,
          d =
            !(e || (e = o("I64"))).equal(s, (e || (e = o("I64"))).zero) &&
            !(e || (e = o("I64"))).equal(s, (e || (e = o("I64"))).one)
              ? s
              : void 0;
        return c != null
          ? d != null
            ? i.bounds({ gte: o("ReQL").key(c), lte: o("ReQL").key(d) })
            : i.bounds({ gte: o("ReQL").key(c) })
          : d != null
            ? i.bounds({ lte: o("ReQL").key(d) })
            : i;
      }
      return o("ReQL").empty();
    }
    ((l.parentRange = c),
      (l.parentRangeKeys = d),
      (l.secondaryRange = m),
      (l.folderRows = p),
      (l.parentIndexThreads = _),
      (l.pinnedThreadsByTime = f),
      (l.parentIndexInRange = g));
  },
  98,
);
