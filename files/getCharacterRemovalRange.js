__d(
  "getCharacterRemovalRange",
  ["invariant", "DraftEntitySegments", "getRangesForDraftEntity"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n, r, o) {
      var a = r.getStartOffset(),
        i = r.getEndOffset(),
        l = t.getEntityAt(a),
        u = n.getEntityAt(i - 1);
      if ((l == null || l === "") && (u == null || u === "")) return r;
      var c = r;
      if (l != null && l !== "" && l === u) c = s(e, t, c, o, l, !0, !0);
      else if (l != null && l !== "" && u != null && u !== "") {
        var d = s(e, t, c, o, l, !1, !0),
          m = s(e, n, c, o, u, !1, !1);
        c = c.merge({
          anchorOffset: d.getAnchorOffset(),
          focusOffset: m.getFocusOffset(),
          isBackward: !1,
        });
      } else if (l != null && l !== "") {
        var p = s(e, t, c, o, l, !1, !0);
        c = c.merge({ anchorOffset: p.getStartOffset(), isBackward: !1 });
      } else if (u != null && u !== "") {
        var _ = s(e, n, c, o, u, !1, !1);
        c = c.merge({ focusOffset: _.getEndOffset(), isBackward: !1 });
      }
      return c;
    }
    function s(e, t, r, o, a, i, s) {
      var u = r.getStartOffset(),
        c = r.getEndOffset(),
        d = e.get(a),
        m = d.getMutability(),
        p = s ? u : c;
      if (m === "MUTABLE") return r;
      var _ = n("getRangesForDraftEntity")(t, a).filter(function (e) {
        return p <= e.end && p >= e.start;
      });
      _.length === 1 || l(0, 5779);
      var f = _[0];
      if (m === "IMMUTABLE")
        return r.merge({
          anchorOffset: f.start,
          focusOffset: f.end,
          isBackward: !1,
        });
      i || (s ? (c = f.end) : (u = f.start));
      var g = n("DraftEntitySegments").getRemovalRange(
        u,
        c,
        t.getText().slice(f.start, f.end),
        f.start,
        o,
      );
      return r.merge({
        anchorOffset: g.start,
        focusOffset: g.end,
        isBackward: !1,
      });
    }
    a.exports = e;
  },
  null,
);
