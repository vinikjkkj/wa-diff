__d(
  "AdsCombinedStoreUtils",
  ["LoadObject"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = new Set(["campaign_id", "adset_id"]);
    function s(t) {
      var n = {};
      return (
        t.values.forEach(function (t, r) {
          var o = u(t);
          n[r] = e.has(r) && typeof o == "number" ? String(o) : o;
        }),
        n
      );
    }
    function u(e) {
      return e.newValue && e.newValue.toJS ? e.newValue.toJS() : e.newValue;
    }
    function c(e, t) {
      return e.map(function (e) {
        if (t.isLoading())
          return e
            ? r("LoadObject").withValue(e, { creatorModuleID: i.id }).loading()
            : r("LoadObject").loading({ creatorModuleID: i.id });
        var n = t.getValue();
        if (n == null || n.values.isEmpty())
          return e || r("LoadObject").empty({ creatorModuleID: i.id });
        var o = s(n);
        return e == null
          ? babelHelpers.extends({}, o, {
              account_id: n.accountID,
              id: n.objectID,
            })
          : babelHelpers.extends({}, e, o);
      });
    }
    function d(e, t, n) {
      return e.map(function (r) {
        if (t.isLoading()) return e.loading();
        var o = t.getValue();
        if (o == null || o.values.isEmpty()) return r;
        if (r == null)
          switch (n) {
            case "account_id":
              return o.accountID;
            case "id":
              return o.objectID;
          }
        return m(r, o.values.get(n));
      });
    }
    function m(e, t) {
      if (t != null) {
        var n = u(t);
        return n;
      }
      return e;
    }
    ((l.getDraftValueByKey = s),
      (l.getDraftValue = u),
      (l.combineData = c),
      (l.combineSingleFieldData = d));
  },
  98,
);
