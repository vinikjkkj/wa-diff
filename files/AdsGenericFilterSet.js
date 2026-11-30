__d(
  "AdsGenericFilterSet",
  ["LegacyImmutableObject", "observeRuntimeType"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {},
      s = [],
      u = ";",
      c = (function (t) {
        function n(n) {
          r("observeRuntimeType")(n, "AdsGenericFilterSet.constructor.filters");
          var o,
            a = [];
          switch (n.length) {
            case 0: {
              var i = new Error("AdsGenericFilterSet contains no filter");
              throw (i.stack, i);
            }
            case 1:
              (a.push(n[0]), (o = n[0].key));
              break;
            default:
              var l = {};
              ((s.length = 0),
                n.forEach(function (e) {
                  var t = e.key;
                  t in l || (a.push(e), (l[t] = !0), s.push(t));
                }),
                s.sort(),
                (o = s.join(u)));
          }
          return (
            (e.values = a),
            (e.key = "(" + o + ")"),
            t.call(this, e) || this
          );
        }
        babelHelpers.inheritsLoose(n, t);
        var o = n.prototype;
        return (
          (o.toString = function () {
            return this.key;
          }),
          (o.toAPI = function () {
            for (var e = this.values, t = [], n = 0; n < e.length; n++) {
              var r = e[n].toAPI();
              r != null && t.push(r);
            }
            return t;
          }),
          (o.getCompleteFilters = function () {
            var e = this.values.filter(function (e) {
              return e.isComplete();
            });
            return e.length ? new this.constructor(e) : void 0;
          }),
          (o.getValues = function () {
            return this.values;
          }),
          n
        );
      })(r("LegacyImmutableObject"));
    l.default = c;
  },
  98,
);
