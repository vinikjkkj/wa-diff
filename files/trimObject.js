__d(
  "trimObject",
  ["isEmpty", "isFalsey"],
  function (t, n, r, o, a, i, l) {
    var e;
    function s(t) {
      if (r("isFalsey")(t)) return t;
      var n = JSON.stringify(t);
      if (n === void 0) return t;
      var o = JSON.parse(n);
      for (var a in o)
        if (Object.prototype.hasOwnProperty.call(o, a)) {
          var i = o[a];
          if (i === "") delete o[a];
          else if (i instanceof Array) i.length === 0 && delete o[a];
          else if (typeof i == "object") {
            var l = s(i);
            (e || (e = r("isEmpty")))(l) ? delete o[a] : (o[a] = l);
          }
        }
      return o;
    }
    l.default = s;
  },
  98,
);
