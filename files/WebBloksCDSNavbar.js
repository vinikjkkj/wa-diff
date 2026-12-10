__d(
  "WebBloksCDSNavbar",
  ["WebBloksComponentContext", "WebBloksModel"],
  function (t, n, r, o, a, i, l) {
    var e = o("WebBloksModel").defineWebBloksAttributeKey("#");
    function s(t) {
      var n = t.node,
        r = o("WebBloksComponentContext").useWebBloksContext(),
        a = r.renderNode,
        i = n.get(e);
      return a(i);
    }
    l.default = s;
  },
  98,
);
