__d(
  "MAWGetLatestThreadIdsApi",
  ["MAWInMemoryThreadStore", "Promise", "WALogger"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c = function (r) {
        o("WALogger").LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[labyrinth_web] getLatestThreadIds started",
            ])),
        );
        var t = o("MAWInMemoryThreadStore")
          .getNonTxReadonlyInMemoryThreadStore()
          .getAll()
          .sort(function (e, t) {
            return t.threadOrder.localeCompare(e.threadOrder);
          })
          .slice(0, r)
          .map(function (e) {
            return e.jid.split("@")[0];
          });
        return (
          o("WALogger").LOG(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[labyrinth_web] getLatestThreadIds complete, threads count: ",
                "",
              ])),
            t.length,
          ),
          (u || (u = n("Promise"))).resolve(t)
        );
      };
    l.getLatestThreadIds = c;
  },
  98,
);
