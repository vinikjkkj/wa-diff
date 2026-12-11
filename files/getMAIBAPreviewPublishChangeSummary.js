__d(
  "getMAIBAPreviewPublishChangeSummary",
  ["MAIBAPreviewPublishStructuredDiff"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return Array.from(e).sort().join(",");
    }
    function s(t) {
      var n,
        r = new Set(),
        a = new Set(),
        i = new Set(),
        l =
          (n = o("MAIBAPreviewPublishStructuredDiff").asStructuredObject(
            t == null ? void 0 : t.spec_diff,
          )) == null
            ? void 0
            : n.fragments;
      if (Array.isArray(l))
        for (var s of l) {
          var u = o("MAIBAPreviewPublishStructuredDiff").asStructuredObject(s);
          if (u != null) {
            (typeof u.action == "string" && r.add(u.action),
              typeof u.object_level == "string" && a.add(u.object_level));
            var c = u.changes;
            if (Array.isArray(c))
              for (var d of c) {
                var m,
                  p =
                    (m = o(
                      "MAIBAPreviewPublishStructuredDiff",
                    ).asStructuredObject(d)) == null
                      ? void 0
                      : m.field;
                typeof p == "string" && i.add(p);
              }
          }
        }
      return { fieldKeys: e(i), fragmentActions: e(r), objectLevels: e(a) };
    }
    l.default = s;
  },
  98,
);
