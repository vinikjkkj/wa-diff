__d(
  "EditorBidiService",
  ["UnicodeBidiService", "immutable", "nullthrows"],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("immutable").OrderedMap,
      l,
      s = {
        getDirectionMap: function (r, o) {
          l ? l.reset() : (l = new (n("UnicodeBidiService"))());
          var t = r.getBlockMap(),
            a = t.valueSeq().map(function (e) {
              return n("nullthrows")(l).getDirection(e.getText());
            }),
            i = e(t.keySeq().zip(a));
          return o != null && n("immutable").is(o, i) ? o : i;
        },
      };
    a.exports = s;
  },
  null,
);
