__d(
  "getNextDelimiterBlockKey",
  ["ContentBlockNode"],
  function (t, n, r, o, a, i) {
    var e = function (t, r) {
      var e = t instanceof n("ContentBlockNode");
      if (!e) return null;
      var o = t.getNextSiblingKey();
      if (o != null && o !== "") return o;
      var a = t.getParentKey();
      if (a == null || a === "") return null;
      for (var i = r.get(a); i && !i.getNextSiblingKey(); ) {
        var l = i.getParentKey();
        i = l != null && l !== "" ? r.get(l) : null;
      }
      return i ? i.getNextSiblingKey() : null;
    };
    a.exports = e;
  },
  null,
);
