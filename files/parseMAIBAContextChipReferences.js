__d(
  "parseMAIBAContextChipReferences",
  [
    "MAIBAContextAssetTypeLabels",
    "MAIBAUserMessageContextChipTypes",
    "escapeRegex",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = '(?:[^"\\\\]|\\\\[\\\\"])*',
      s = "[^)\\s]{1,64}",
      u = /[A-Za-z0-9]/,
      c = null;
    function d(e) {
      if (!e.includes('"')) return [];
      var t = m(),
        n = t.pattern,
        r = t.typeByLabel;
      if (n == null) return [];
      var o = [];
      n.lastIndex = 0;
      for (var a = n.exec(e); a != null; a = n.exec(e)) {
        var i, l, s;
        if (u.test(e.charAt(a.index - 1))) {
          n.lastIndex = a.index + 1;
          continue;
        }
        var c = (i = a[1]) != null ? i : a[4],
          d = (l = a[2]) != null ? l : a[5],
          p = c == null ? null : r.get(c);
        if (!(p == null || d == null)) {
          var _ = d.replace(/\\([\\"])/g, "$1");
          o.push({
            display_name: _,
            entity_id: (s = a[3]) != null ? s : _,
            entity_type: p,
            matched_text: a[0],
          });
        }
      }
      return o;
    }
    function m() {
      if (c != null) return c;
      var t = o("MAIBAContextAssetTypeLabels").MAIBA_CONTEXT_ASSET_TYPE_LABELS,
        n = new Map();
      for (var r of o("MAIBAUserMessageContextChipTypes")
        .RENDERABLE_CONTEXT_CHIP_TYPES)
        if (Object.hasOwn(t, r)) {
          var a = t[r]().toString();
          n.set(a, n.has(a) ? null : r);
        }
      var i = [],
        l = [];
      for (var u of n) {
        var d = u[0],
          m = u[1];
        m == null ||
          d === "" ||
          (o("MAIBAContextAssetTypeLabels").getMAIBAContextChipReferenceID(
            m,
            "",
          ) == null
            ? l.push(d)
            : i.push(d));
      }
      var _ = [];
      (i.length > 0 &&
        _.push("(" + p(i) + ') "(' + e + ')" \\(ID (' + s + ")\\)"),
        l.length > 0 && _.push("(" + p(l) + ') "(' + e + ')"'));
      var f = {
        pattern: _.length > 0 ? new RegExp(_.join("|"), "g") : null,
        typeByLabel: n,
      };
      return ((c = f), f);
    }
    function p(e) {
      return e.map(r("escapeRegex")).join("|");
    }
    l.default = d;
  },
  98,
);
