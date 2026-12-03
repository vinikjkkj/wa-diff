__d(
  "WAWebPathfinderEditKey",
  ["WAWebPathfinderPIIFilter", "justknobx"],
  function (t, n, r, o, a, i, l) {
    var e = ["data-testid", "id"],
      s = "data-testid",
      u = 5,
      c = /^(?:_r_[0-9a-z]+_|:r[0-9a-z]+:|\u00ABr[0-9a-z]+\u00BB)$/;
    function d(t) {
      var n = m(t);
      if (n !== void 0) return n;
      for (var r = 0, a = t.parentElement; a != null && r < u; ) {
        r++;
        for (var i of e) {
          var l = a.getAttribute(i);
          if (l != null && l !== "")
            return o("WAWebPathfinderPIIFilter").hasUnsafePathfinderTrackingId(
              l,
            )
              ? null
              : i + "=" + l + "@" + String(r);
        }
        a = a.parentElement;
      }
      return g(t);
    }
    function m(t) {
      for (var n of e) {
        var r = t.getAttribute(n);
        if (r != null && r !== "")
          return n === "id" && p(r)
            ? _(t, r)
            : o("WAWebPathfinderPIIFilter").hasUnsafePathfinderTrackingId(r)
              ? null
              : n + "=" + r;
      }
    }
    function p(e) {
      return r("justknobx")._("8894") && c.test(e);
    }
    function _(e, t) {
      if (
        !(e instanceof HTMLInputElement) &&
        !(e instanceof HTMLTextAreaElement)
      )
        return "id=" + t;
      for (var n = 0, r = e.parentElement; r != null && n < u; ) {
        n++;
        var a = r.getAttribute(s);
        if (a != null && a !== "")
          return f(r) ||
            o("WAWebPathfinderPIIFilter").hasUnsafePathfinderTrackingId(a)
            ? "id=" + t
            : s + "=" + a + "@" + String(n);
        r = r.parentElement;
      }
      return "id=" + t;
    }
    function f(e) {
      return (
        e.getElementsByTagName("input").length +
          e.getElementsByTagName("textarea").length >
        1
      );
    }
    function g(e) {
      var t = e.getAttribute("name");
      return t != null && t !== ""
        ? o("WAWebPathfinderPIIFilter").hasUnsafePathfinderTrackingId(t)
          ? null
          : "tag=" + e.tagName + ";name=" + t
        : "tag=" + e.tagName;
    }
    l.getStableEditKey = d;
  },
  98,
);
