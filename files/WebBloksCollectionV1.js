__d(
  "WebBloksCollectionV1",
  [
    "WebBloksCollectionHelpers",
    "WebBloksCollectionMinificationKeys",
    "WebBloksCollectionScrollRefs",
    "WebBloksComponentContext",
    "WebBloksStyle",
    "WebBloksUtils",
    "react",
    "useWebBloksCollectionHiddenBeforeStart",
    "useWebBloksCollectionScrollHandlers",
    "useWebBloksCollectionScrollingElementStyle",
    "useWebBloksCollectionStickyChildStyle",
    "useWebBloksCollectionStopPropagation",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react"));
    function u(e) {
      var t = e.externalStyle,
        n = e.node,
        a = n.getSubNodes(
          o("WebBloksCollectionMinificationKeys").COLLECTION_CHILDREN,
        ),
        i = o("WebBloksStyle").useStyle(n, t),
        l = i.ref,
        u = i.style,
        d = i.wrapper,
        m = i.wrapperProps,
        p = r("useWebBloksCollectionScrollingElementStyle")(n),
        _ = p.scrollingElementClassNames,
        f = p.scrollingElementStyle,
        g = o(
          "WebBloksCollectionScrollRefs",
        ).useWebbloksCollectionScrollContainerRef(n);
      r("useWebBloksCollectionScrollHandlers")(n);
      var h = r("useWebBloksCollectionHiddenBeforeStart")(n),
        y = r("useWebBloksCollectionStopPropagation")(l);
      return d(
        s.jsx(
          "div",
          babelHelpers.extends(
            {},
            m,
            {
              ref: function (t) {
                ((g.current = t), (l.current = t));
              },
              className: o("WebBloksStyle").classNames.apply(
                void 0,
                [o("WebBloksStyle").WebBloksStyles.container].concat(_),
              ),
              style: babelHelpers.extends({}, f, u, {
                display: "block",
                pointerEvents: "auto",
              }),
            },
            y,
            {
              children:
                a &&
                a.map(function (e, t) {
                  return s.jsx(
                    c,
                    {
                      node: e,
                      collectionNode: n,
                      isFirstItem: t === 0,
                      isLastItem: t === a.length - 1,
                      isHidden: t < h,
                    },
                    e.clientId,
                  );
                }),
            },
          ),
        ),
      );
    }
    u.displayName = u.name + " [from " + i.id + "]";
    function c(e) {
      var t,
        n = e.collectionNode,
        a = e.isFirstItem,
        i = e.isHidden,
        l = e.isLastItem,
        s = e.node,
        u = o("WebBloksComponentContext").useWebBloksContext(),
        c = u.renderNode,
        p = n.get(
          (t = o("WebBloksCollectionMinificationKeys")).COLLECTION_DIRECTION,
        ),
        _ = n.get(t.COLLECTION_ITEM_SPACING),
        f = n.get(t.COLLECTION_SNAP),
        g = n.get(t.COLLECTION_SNAP_STYLE),
        h = n.get(t.COLLECTION_SPACING_AFTER),
        y = n.get(t.COLLECTION_SPACING_BEFORE),
        C = p === "column",
        b = l
          ? h != null
            ? o("WebBloksUtils").toPx(h)
            : 0
          : o("WebBloksUtils").toPx(_),
        v = a && y != null ? o("WebBloksUtils").toPx(y) : void 0,
        S = o("WebBloksCollectionHelpers").getCollectionCellAlign(s),
        R = o("WebBloksCollectionHelpers").shouldStretchCollectionChild(s),
        L = {};
      C
        ? (v != null && (L.marginTop = v),
          b != null && (L.marginBottom = b),
          R
            ? (L.width = "100%")
            : (o("WebBloksCollectionHelpers").getBaseCrossAxisSize(
                s,
                "width",
              ) == null && (L.width = "fit-content"),
              (S === "center" || S === "end") && (L.marginLeft = "auto"),
              (S === "center" || S === "start") && (L.marginRight = "auto")),
          m(s, "height") && (L.height = "auto"))
        : (v != null && (L.marginLeft = v),
          b != null && (L.marginRight = b),
          (L.display = "inline-flex"),
          (L.verticalAlign = d[S != null ? S : "stretch"]),
          R && (L.height = "100%"),
          m(s, "width") && (L.width = "auto"));
      var E;
      return (
        g == null || g === "pager" ? (E = "always") : (E = "normal"),
        c(
          s,
          babelHelpers.extends(
            {},
            L,
            r("useWebBloksCollectionStickyChildStyle")({
              node: s,
              direction: p,
            }),
            { scrollSnapAlign: f, scrollSnapStop: E },
            i ? { display: "none" } : null,
          ),
        )
      );
    }
    c.displayName = c.name + " [from " + i.id + "]";
    var d = {
      start: "top",
      center: "middle",
      end: "bottom",
      stretch: "bottom",
    };
    function m(e, t) {
      var n,
        r = e.getStyle(o("WebBloksCollectionMinificationKeys").FLEX_STYLE),
        a =
          t === "width"
            ? r == null
              ? void 0
              : r.get(o("WebBloksCollectionMinificationKeys").FLEX_STYLE_WIDTH)
            : r == null
              ? void 0
              : r.get(
                  o("WebBloksCollectionMinificationKeys").FLEX_STYLE_HEIGHT,
                );
      return (n = a == null ? void 0 : a.endsWith("%")) != null ? n : !1;
    }
    l.default = u;
  },
  98,
);
