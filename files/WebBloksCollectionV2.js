__d(
  "WebBloksCollectionV2",
  [
    "WebBloksBooleanUtils",
    "WebBloksCollectionChildBase",
    "WebBloksCollectionHelpers",
    "WebBloksCollectionMinificationKeys",
    "WebBloksCollectionPagingAnchor",
    "WebBloksCollectionScrollRefs",
    "WebBloksEnvironmentContext",
    "WebBloksStyle",
    "WebBloksUtils",
    "react",
    "usePersistentScroll",
    "useWebBloksCollectionHiddenBeforeStart",
    "useWebBloksCollectionScrollHandlers",
    "useWebBloksCollectionScrollingElementStyle",
    "useWebBloksCollectionStopPropagation",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react"));
    function u(e) {
      var t,
        n,
        a = e.externalStyle,
        i = e.node,
        l = i.getSubNodes(
          (n = o("WebBloksCollectionMinificationKeys")).COLLECTION_CHILDREN,
        ),
        u = i.get(n.COLLECTION_DIRECTION),
        d = i.get(n.COLLECTION_ITEM_SPACING),
        m = i.get(n.COLLECTION_PERSIST_SCROLL_POSITION),
        p = i.get(n.COLLECTION_SPACING_AFTER),
        _ = i.get(n.COLLECTION_SPACING_BEFORE),
        f = o("WebBloksStyle").useStyle(i, a),
        g = f.ref,
        h = f.style,
        y = f.wrapper,
        C = f.wrapperProps,
        b = r("useWebBloksCollectionScrollingElementStyle")(i),
        v = b.scrollingElementClassNames,
        S = b.scrollingElementStyle,
        R = o(
          "WebBloksCollectionScrollRefs",
        ).useWebbloksCollectionScrollContainerRef(i);
      r("useWebBloksCollectionScrollHandlers")(i);
      var L = r("useWebBloksCollectionHiddenBeforeStart")(i),
        E = o("WebBloksEnvironmentContext").useWebBloksEnvironment(),
        k = E.isRtl;
      r("usePersistentScroll")({
        childCount: (t = l == null ? void 0 : l.length) != null ? t : 0,
        enabled: o("WebBloksBooleanUtils").isTrue(m),
        isRtl: k,
        isVertical: u === "column",
        node: i,
        scrollableElementRef: g,
      });
      var I = function (t, n, r) {
          return (
            r === void 0 && (r = !1),
            s.jsx(
              c,
              { scrollerRef: g, node: t, collectionNode: i, isHidden: r },
              n,
            )
          );
        },
        T = r("useWebBloksCollectionStopPropagation")(g),
        D = o("WebBloksCollectionHelpers").getDirectionPropNames(u),
        x = D.crossAxisSize,
        $ = D.mainAxisMarginEnd,
        P = D.mainAxisMarginStart,
        N = D.mainAxisSize,
        M = {};
      return (
        (M[N] = "max-content"),
        (M[x] = "100%"),
        (M[P] = _ != null ? o("WebBloksUtils").toPx(_) : void 0),
        (M[$] = p != null ? o("WebBloksUtils").toPx(p) : void 0),
        y(
          s.jsx(
            "div",
            babelHelpers.extends(
              {},
              C,
              {
                ref: g,
                className: o("WebBloksStyle").classNames.apply(
                  void 0,
                  [o("WebBloksStyle").WebBloksStyles.container].concat(v),
                ),
                style: babelHelpers.extends({}, S, h, {
                  display: "block",
                  pointerEvents: "auto",
                  containerType: o(
                    "WebBloksCollectionHelpers",
                  ).getContainerType(i),
                }),
              },
              T,
              {
                children: s.jsx("div", {
                  ref: R,
                  style: babelHelpers.extends(
                    {
                      display: "flex",
                      flexDirection: u,
                      gap: o("WebBloksUtils").toPx(d),
                    },
                    M,
                  ),
                  children: o("WebBloksBooleanUtils").isTrue(m)
                    ? s.jsx(r("WebBloksCollectionPagingAnchor"), {
                        containerRef: R,
                        isRtl: k,
                        isVertical: u === "column",
                        items: l != null ? l : [],
                        renderItem: I,
                        scrollerRef: g,
                      })
                    : l &&
                      l.map(function (e, t) {
                        return I(e, e.clientId, t < L);
                      }),
                }),
              },
            ),
          ),
        )
      );
    }
    u.displayName = u.name + " [from " + i.id + "]";
    function c(e) {
      var t = e.collectionNode,
        n = e.isHidden,
        o = e.node,
        a = e.scrollerRef;
      return s.jsx(r("WebBloksCollectionChildBase"), {
        collectionNode: t,
        extraStyles: n ? { display: "none" } : null,
        node: o,
        scrollerRef: a,
      });
    }
    ((c.displayName = c.name + " [from " + i.id + "]"), (l.default = u));
  },
  98,
);
