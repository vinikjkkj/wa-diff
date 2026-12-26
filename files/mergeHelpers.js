__d(
  "mergeHelpers",
  ["fbt", "invariant"],
  function (t, n, r, o, a, i, l, s, u) {
    "use strict";
    var e = 36,
      c = function (t) {
        return (
          typeof t != "object" ||
          t instanceof Date ||
          t === null ||
          s.isFbtInstance(t)
        );
      },
      d = {
        MAX_MERGE_DEPTH: e,
        isTerminal: c,
        normalizeMergeArg: function (t) {
          return t == null ? {} : t;
        },
        checkMergeArrayArgs: function (t, n) {
          (Array.isArray(t) && Array.isArray(n)) || u(0, 3714, t, n);
        },
        checkMergeObjectArgs: function (t, n) {
          (d.checkMergeObjectArg(t), d.checkMergeObjectArg(n));
        },
        checkMergeObjectArg: function (t) {
          (!c(t) && !Array.isArray(t)) || u(0, 3715, t);
        },
        checkMergeIntoObjectArg: function (t) {
          ((!c(t) || typeof t == "function") && !Array.isArray(t)) ||
            u(0, 3716, t);
        },
        checkMergeLevel: function (n) {
          n < e || u(0, 3717);
        },
        checkArrayStrategy: function (t) {
          t == null || t in d.ArrayStrategies || u(0, 3718);
        },
        ArrayStrategies: {
          Clobber: "Clobber",
          Concat: "Concat",
          IndexByIndex: "IndexByIndex",
        },
      },
      m = d;
    l.default = m;
  },
  98,
);
