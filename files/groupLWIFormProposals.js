__d(
  "groupLWIFormProposals",
  [],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t = e.attributes_json;
      if (
        e.__typename !== "XFBMAIBAClientValue" ||
        e.format_type !== "LWI_FORM_PROPOSAL" ||
        t == null
      )
        return null;
      try {
        var n = JSON.parse(t),
          r = typeof n == "object" && n != null && !Array.isArray(n) ? n : null,
          o = r == null ? void 0 : r.field;
        return typeof o == "string" && o.startsWith("audience_")
          ? { form: r == null ? void 0 : r.form, json: t }
          : null;
      } catch (e) {
        return null;
      }
    }
    function s(t) {
      var n = new WeakMap(),
        r = new WeakSet(),
        o = null,
        a = null,
        i = [];
      for (var l of t)
        for (var s of (u = l == null ? void 0 : l.entity_ranges) != null
          ? u
          : []) {
          var u,
            c = s == null ? void 0 : s.entity;
          if (c != null) {
            var d = e(c);
            if (d != null) {
              var m = d.json;
              if (o == null) {
                ((o = c), (a = d.form), i.push(m));
                continue;
              }
              c === o || d.form !== a || (i.includes(m) || i.push(m), r.add(c));
            }
          }
        }
      return o == null
        ? { groups: n, skip: r }
        : (n.set(o, i), { groups: n, skip: r });
    }
    l.default = s;
  },
  98,
);
