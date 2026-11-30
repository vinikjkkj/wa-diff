__d(
  "createEditorStateWithRanges",
  [
    "invariant",
    "ContentState",
    "DraftModifier",
    "EditorState",
    "SelectionState",
    "UnicodeUtils",
    "createPlainBlocksFromText",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e;
    function u(t) {
      var n = t.addEntityToContentStateFn,
        a = t.allowUndo,
        i = t.decorator,
        l = t.ranges,
        u = t.splitIntoBlocks,
        c = t.text;
      (u === void 0 && (u = !0), c || (c = ""));
      var d = [],
        m = [],
        p = u === !0 ? c.split(/(\r\n?|\n)/g) : [c],
        _ = 0;
      p.forEach(function (t, n) {
        (n % 2 === 0 && (d.push(t), m.push(_)),
          (_ += (e || (e = o("UnicodeUtils"))).strlen(t)));
      });
      var f = r("createPlainBlocksFromText")(d),
        g = r("ContentState").createFromBlockArray(f);
      if (l && l.length && n) {
        var h = n;
        g = l.reduce(function (t, n) {
          for (
            var a = h(n, t),
              i = a.getLastCreatedEntityKey(),
              l = n.offset,
              u = l + n.length,
              c,
              d,
              p,
              _,
              g = 0;
            g < m.length;
            g++
          ) {
            var y = m[g],
              C = m[g + 1],
              b = C === void 0;
            if (
              ((b || (l >= y && l < C)) && ((c = f[g]), (d = l - y)),
              b || (u >= y && u < C))
            ) {
              ((p = f[g]), (_ = u - y));
              break;
            }
          }
          (c && p) || s(0, 1022);
          var v = (e || (e = o("UnicodeUtils"))).substr(c.getText(), 0, d),
            S = v.length,
            R = e.substr(p.getText(), 0, _),
            L = R.length,
            E = new (r("SelectionState"))({
              anchorKey: c.getKey(),
              anchorOffset: S,
              focusKey: p.getKey(),
              focusOffset: L,
              isBackward: !1,
              hasFocus: !1,
            }),
            k = o("DraftModifier").applyEntity(a, E, i);
          return k;
        }, g);
      }
      var y = r("EditorState").createWithContent(g, i);
      return (a === !1 && (y = r("EditorState").set(y, { allowUndo: !1 })), y);
    }
    l.default = u;
  },
  98,
);
