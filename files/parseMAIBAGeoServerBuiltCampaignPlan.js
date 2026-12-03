__d(
  "parseMAIBAGeoServerBuiltCampaignPlan",
  ["parseMAIBACampaignPlanCardData"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 32,
      s = new Map();
    function u(t, n, r) {
      if (r !== "true") return null;
      var o = (n != null ? n : "") + "\0" + (t != null ? t : "");
      if (s.has(o)) return s.get(o);
      var a = m(t, n);
      if (s.size >= e)
        for (var i of s.keys()) {
          s.delete(i);
          break;
        }
      return (s.set(o, a), a);
    }
    var c = {
      "&amp;": "&",
      "&apos;": "'",
      "&gt;": ">",
      "&lt;": "<",
      "&quot;": '"',
      "&#10;": "\n",
    };
    function d(e) {
      return /(?:[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])/.test(
        e,
      )
        ? ""
        : e
            .normalize("NFC")
            .replace(/\uFEFF/g, "")
            .replace(/\s+/g, " ")
            .trim()
            .toLowerCase();
    }
    function m(e, t) {
      var n = r("parseMAIBACampaignPlanCardData")(e);
      if (n == null || t == null) return null;
      var o = t.replace(/&(?:amp|apos|gt|lt|quot|#10);/g, function (e) {
          var t;
          return (t = c[e]) != null ? t : e;
        }),
        a = d(n.goal.text),
        i = n.goal.kind === "quote" ? "\u201C" + a + "\u201D" : a;
      return a !== "" && d(o).startsWith(i + " \u2014 ") ? n : null;
    }
    l.default = u;
  },
  98,
);
