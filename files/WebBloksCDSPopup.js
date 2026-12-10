__d(
  "WebBloksCDSPopup",
  [
    "WebBloksComponentContext",
    "WebBloksConstants",
    "WebBloksLegacyTraverser",
    "WebBloksModel",
    "WebBloksPortal",
    "WebBloksStyle",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react")),
      u = e,
      c = u.useLayoutEffect,
      d = u.useRef,
      m = o("WebBloksModel").defineWebBloksAttributeKey("#"),
      p = o("WebBloksModel").defineWebBloksAttributeKey("$"),
      _ = o("WebBloksModel").defineWebBloksAttributeKey("&");
    function f(e) {
      var t = e.node,
        n = t.get(p),
        a = t.get(_),
        i = t.getSubNodes(o("WebBloksConstants").CHILDREN_ATTRIBUTE_KEY),
        l = t.get(m),
        u = o("WebBloksComponentContext").useWebBloksContext(),
        f = u.objectSet,
        h = u.renderChildren,
        y = u.treeManager,
        C = d(),
        b = o("WebBloksLegacyTraverser").findComponentByServerId(
          y,
          l,
          f.environment.traversalKeys,
        ),
        v = f.environment.isRtl;
      return (
        c(
          function () {
            var e;
            if (b != null) {
              var t =
                  (e = b.uiMutableContainer.domNode) == null
                    ? void 0
                    : e.current,
                r = C.current;
              if (!(t == null || r == null)) {
                var o = t.getBoundingClientRect(),
                  i = o.bottom + (a != null ? a : 0);
                ((r.style.width = o.width + "px"),
                  (r.style.top = i + "px"),
                  v
                    ? (r.style.right = o.right + (n != null ? n : 0) + "px")
                    : (r.style.left = o.left + (n != null ? n : 0) + "px"));
                var l = i - r.getBoundingClientRect().top;
                l > 0 && (r.style.top = i + l + "px");
              }
            }
          },
          [b, v, n, a],
        ),
        s.jsx(r("WebBloksPortal"), {
          children: s.jsx("div", { ref: C, className: g.root, children: h(i) }),
        })
      );
    }
    f.displayName = f.name + " [from " + i.id + "]";
    var g = o("WebBloksStyle").createStyles({ root: { position: "fixed" } });
    l.default = f;
  },
  98,
);
