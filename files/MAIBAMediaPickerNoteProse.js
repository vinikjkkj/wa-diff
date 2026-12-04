__d(
  "MAIBAMediaPickerNoteProse",
  ["MAIBARecommendMediaIntent"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return e != null && typeof e == "object" && !Array.isArray(e) ? e : null;
    }
    function s(e, t) {
      var n = new Set();
      if (
        (e == null ? void 0 : e.__typename) !== "XFBMAIBAOptionalityObject" ||
        e.widget_variant !== "MEDIA_TILES" ||
        typeof e.notes_json != "string"
      )
        return n;
      var r = o("MAIBARecommendMediaIntent").parseMAIBAMediaPickerNotes(
        e.notes_json,
      );
      if (!t.has(o("MAIBARecommendMediaIntent").getMAIBAMediaPickerNotesKey(r)))
        return n;
      for (var a of r) a.text.trim() !== "" && n.add(a.text.trim());
      return n;
    }
    function u(t, n) {
      var r = new Set();
      return (
        t.forEach(function (o, a) {
          var i,
            l = (i = e(o)) == null ? void 0 : i.entity_ranges;
          for (var u of Array.isArray(l) ? l : [])
            for (
              var c, d = s(e((c = e(u)) == null ? void 0 : c.entity), n), m = 0;
              d.size > 0 && m < a;
              m++
            ) {
              var p,
                _ = e(t[m]),
                f = _ == null ? void 0 : _.entity_ranges;
              ((_ == null ? void 0 : _.block_type) === "UNSTYLED" ||
                (_ == null ? void 0 : _.block_type) === "PARAGRAPH") &&
                ((p = _.depth) != null ? p : 0) === 0 &&
                (!Array.isArray(f) || f.length === 0) &&
                typeof _.text == "string" &&
                d.has(_.text.trim()) &&
                r.add(m);
            }
        }),
        r
      );
    }
    l.default = u;
  },
  98,
);
