__d(
  "AdsDMLUtils",
  [
    "AdsDML",
    "AdsDMLQueryHandler_DerivedDataBase",
    "LoadObject",
    "err",
    "memoizeByFirstArgReference",
    "memoizeByReference",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("memoizeByReference")(s);
    function s(e) {
      if (e == null) return r("LoadObject").loading({ creatorModuleID: i.id });
      switch (e.status) {
        case "loading": {
          var t,
            n =
              (t = e.queryBuilder) == null || (t = t.__metadata) == null
                ? void 0
                : t.name;
          return r("LoadObject").loading({
            creatorModuleID: n != null ? i.id + ":" + n : i.id,
          });
        }
        case "error":
          return r("LoadObject").withError(e.error, { creatorModuleID: i.id });
        case "loaded":
          return r("LoadObject").withValue(e.data, { creatorModuleID: i.id });
        case "pending":
          return r("LoadObject").empty({ creatorModuleID: i.id });
        default:
          throw (e.status, r("err")("exhaustive switch case"));
      }
    }
    function u(e, t, n) {
      switch (e.status) {
        case "loading":
          return t.loading(n);
        case "error":
          return t.error(e.error, n);
        case "loaded":
          return t.loaded(e.data, n);
        case "pending":
        default:
          return t.pending ? t.pending(n) : t.error(r("err")("No value"), n);
      }
    }
    var c = function (t, n) {
        var e = o("AdsDMLQueryHandler_DerivedDataBase").modularLoader(function (
          e,
        ) {
          return t.getStores(e);
        }, t);
        return o("AdsDML")
          .Query(n)
          .Derived(function (t) {
            return e(t.vars);
          });
      },
      d = r("memoizeByFirstArgReference")(c);
    function m(e, t) {
      var n = e.dataGetter,
        r = e.store,
        a = o("AdsDMLQueryHandler_DerivedDataBase").modularLoader(
          function (e) {
            return [r];
          },
          function (e) {
            return n(e, r);
          },
        );
      return o("AdsDML")
        .Query(t)
        .Derived(function (e) {
          return a(e.vars);
        });
    }
    var p = r("memoizeByFirstArgReference")(m);
    ((l.toLoadObject = e),
      (l.match = u),
      (l.selectorToQuery = d),
      (l.storeToQuery = p));
  },
  98,
);
