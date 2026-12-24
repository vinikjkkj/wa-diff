__d(
  "MAWInMemoryGroupInfoStore",
  ["MAWDexie", "MAWDexieTable", "MAWInMemoryStore", "MAWTransactionMode"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = new (o("MAWInMemoryStore").MAWInMemoryStore)("groupInfo", function (
        e,
      ) {
        return e.groupJid;
      }),
      s = function () {
        return o("MAWDexieTable").getDexiePSDItem("groupInfoAccessMode");
      };
    function u() {
      e.clear();
    }
    function c() {
      return o("MAWInMemoryStore").getReadwriteInMemoryStore(e, s);
    }
    function d() {
      return e.committedView();
    }
    function m(t) {
      return r("MAWDexie").currentTransaction != null &&
        s() === o("MAWTransactionMode").READWRITE
        ? c().get(t)
        : e.getCommitted(t);
    }
    function p(t) {
      return e.getCommitted(t);
    }
    function _(t) {
      e.nonTransactionView().delete(t);
    }
    function f(t) {
      e.hydrate(t);
    }
    function g(t, n) {
      e.hydrate(babelHelpers.extends({}, n, { groupJid: t }));
    }
    ((l.clearInMemoryGroupInfoStore = u),
      (l.getReadwriteInMemoryGroupInfoStore = c),
      (l.getCommittedInMemoryGroupInfoStore = d),
      (l.getInMemoryGroupInfo = m),
      (l.getCommittedInMemoryGroupInfo = p),
      (l.deleteInMemoryGroupInfo = _),
      (l.storeInMemoryGroupInfo = f),
      (l.hydrateGroupInfoStore = g));
  },
  98,
);
