__d(
  "MAWGetThreadsInfoApi",
  ["MAWInMemoryThreadStore", "Promise", "WALogger"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = function (r) {
        o("WALogger").DEV(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "getThreadIdByDeduplicationKey ",
              "",
            ])),
          r,
        );
        var t = o("MAWInMemoryThreadStore")
          .getNonTxReadonlyInMemoryThreadStore()
          .getAll()
          .find(function (e) {
            var t = e.deduplicationKey;
            return t === r;
          });
        return (s || (s = n("Promise"))).resolve(
          t != null ? { jid: t.jid } : null,
        );
      };
    l.getThreadIdByDeduplicationKey = u;
  },
  98,
);
