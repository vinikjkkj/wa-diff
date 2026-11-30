__d(
  "randomizeBlockMapKeys",
  ["ContentBlockNode", "generateRandomKey", "immutable"],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("immutable").OrderedMap,
      l = function (r) {
        var t = {},
          o;
        return e(
          r
            .withMutations(function (e) {
              e.forEach(function (r, a) {
                var i = r.getKey(),
                  l = r.getNextSiblingKey(),
                  s = r.getPrevSiblingKey(),
                  u = r.getChildKeys(),
                  c = r.getParentKey(),
                  d = n("generateRandomKey")();
                if (((t[i] = d), l != null && l !== "")) {
                  var m = e.get(l);
                  m
                    ? e.setIn([l, "prevSibling"], d)
                    : e.setIn([i, "nextSibling"], null);
                }
                if (s != null && s !== "") {
                  var p = e.get(s);
                  p
                    ? e.setIn([s, "nextSibling"], d)
                    : e.setIn([i, "prevSibling"], null);
                }
                var _ = c != null && c !== "" ? e.get(c) : null;
                if (_) {
                  var f = _.getChildKeys();
                  e.setIn([c, "children"], f.set(f.indexOf(r.getKey()), d));
                } else {
                  if ((e.setIn([i, "parent"], null), o)) {
                    var g = o;
                    (e.setIn([g.getKey(), "nextSibling"], d),
                      e.setIn([i, "prevSibling"], t[g.getKey()]));
                  }
                  o = e.get(i);
                }
                u.forEach(function (t) {
                  var n = e.get(t);
                  n
                    ? e.setIn([t, "parent"], d)
                    : e.setIn(
                        [i, "children"],
                        r.getChildKeys().filter(function (e) {
                          return e !== t;
                        }),
                      );
                });
              });
            })
            .toArray()
            .map(function (e) {
              return [t[e.getKey()], e.set("key", t[e.getKey()])];
            }),
        );
      },
      s = function (r) {
        return e(
          r.toArray().map(function (e) {
            var t = n("generateRandomKey")();
            return [t, e.set("key", t)];
          }),
        );
      },
      u = function (t) {
        var e = t.first() instanceof n("ContentBlockNode");
        return e ? l(t) : s(t);
      };
    a.exports = u;
  },
  null,
);
