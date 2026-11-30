__d(
  "GeoPrivateComplexSelectorListRenderer",
  [
    "GeoBaseSearchableSelectorItem.react",
    "GeoBaseSelectorCategoryItem.react",
    "GeoBaseText.react",
    "GeoMediaItem.react",
    "GeoPrivateBaseSelectorListbox.react",
    "GeoPrivateComplexSelectorCategoryItemContext",
    "GeoPrivateSearchResultBreadcrumbs.react",
    "GeoPrivateSearchableSelectorItemContext",
    "HierarchicalTreeSearchableEntry",
    "Image.react",
    "geoMargin",
    "isTruthy",
    "react",
    "stylex",
    "useGeoTheme",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = s || (s = o("react")),
      c = s.useMemo;
    function d(e) {
      var t = e.binaryControlRenderer,
        n = e.categoryBinaryControlRenderer,
        o = e.categoryRenderer,
        a = o === void 0 ? f : o,
        i = e.entries,
        l = e.emptyContent,
        s = e.getDisabled,
        c = e.getDisabledMessage,
        d = e.getSelectedChildrenCount,
        y = e.isCategorySelectable,
        C = e.isInSearchView,
        b = e.isSearching,
        v = e.itemRenderer,
        S = v === void 0 ? g : v,
        R = e.listboxID,
        L = e.listboxRef,
        E = e.maxEntries,
        k = e.onPress,
        I = e.query,
        T = e.virtualListRef,
        D = e.ratio;
      return E === 0
        ? null
        : function (e) {
            var o = e.labelID,
              f = i.length === 0 && !b,
              g = u.jsx(r("GeoPrivateBaseSelectorListbox.react"), {
                containerRef: L,
                id: R,
                isVirtualized: !0,
                itemCount: E != null ? Math.min(i.length, E) : i.length,
                labelledBy: o,
                shouldUseActiveDescendant: !0,
                virtualListRef: T,
                children: function (o) {
                  var e = o.index,
                    l = i[e];
                  if (!(l instanceof r("HierarchicalTreeSearchableEntry"))) {
                    var f = l
                      .map(function (e) {
                        return e.getUniqueID();
                      })
                      .join(">");
                    return u.jsx(m, { path: l }, "breadcrumb-" + f);
                  }
                  var g = l.getUniqueID(),
                    h = s(l),
                    b = c(l),
                    v = d(l),
                    R =
                      e !== i.length - 1 &&
                      !(
                        i[e + 1] instanceof r("HierarchicalTreeSearchableEntry")
                      ),
                    L = C && R ? r("geoMargin").bottom20 : null;
                  return !C && l.getCategorySearchSource() != null
                    ? u.jsx(
                        p,
                        {
                          binaryControlRenderer: n,
                          disabledMessage: b,
                          entry: l,
                          isCategorySelectable: y,
                          isDisabled: h,
                          onPress: k,
                          query: I,
                          ratio: D,
                          selectedChildrenCount: v,
                          xstyle: L,
                          children: a,
                        },
                        g,
                      )
                    : u.jsx(
                        _,
                        {
                          binaryControlRenderer: t,
                          disabledMessage: b,
                          entry: l,
                          isDisabled: h,
                          query: I,
                          ratio: D,
                          xstyle: L,
                          children: S,
                        },
                        g,
                      );
                },
              });
            return u.jsx("div", {
              className: "x5yr21d",
              children: f ? u.jsx(h, { children: l }) : g,
            });
          };
    }
    function m(t) {
      var n = t.path,
        a = r("useGeoTheme")(),
        i = a.selectSpacing,
        l = i({
          context: "component",
          bounds: "external",
          relation: "unrelated",
          positions: ["horizontal"],
        });
      return u.jsx(
        "div",
        babelHelpers.extends({}, (e || (e = r("stylex"))).props(l), {
          children: u.jsx(
            o("GeoPrivateSearchResultBreadcrumbs.react")
              .GeoSearchResultBreadcrumbs,
            {
              maxVisible: 3,
              children: n.map(function (e) {
                return u.jsx(
                  o("GeoPrivateSearchResultBreadcrumbs.react")
                    .GeoSearchResultBreadcrumb,
                  { label: e.getTitle() },
                  e.getUniqueID(),
                );
              }),
            },
          ),
        }),
      );
    }
    m.displayName = m.name + " [from " + i.id + "]";
    function p(t) {
      var n = t.binaryControlRenderer,
        o = t.children,
        a = t.disabledMessage,
        i = t.entry,
        l = t.isCategorySelectable,
        s = t.isDisabled,
        d = t.onPress,
        m = t.query,
        p = t.ratio,
        _ = t.selectedChildrenCount,
        f = t.xstyle,
        g = c(
          function () {
            return {
              binaryControlRenderer: n,
              isCategorySelectable: l,
              disabledMessage: a,
              entry: i,
              isDisabled: s,
              onPress: function () {
                return d(i);
              },
              queryString: m,
              ratio: p != null ? p : void 0,
              selectedChildrenCount: _,
            };
          },
          [n, l, a, i, s, d, m, p, _],
        );
      return u.jsx(r("GeoPrivateComplexSelectorCategoryItemContext").Provider, {
        value: g,
        children: u.jsx(
          "div",
          babelHelpers.extends({}, (e || (e = r("stylex"))).props(f), {
            children: o(i),
          }),
        ),
      });
    }
    p.displayName = p.name + " [from " + i.id + "]";
    function _(t) {
      var n = t.binaryControlRenderer,
        o = t.children,
        a = t.disabledMessage,
        i = t.entry,
        l = t.isDisabled,
        s = t.query,
        d = t.ratio,
        m = t.xstyle,
        p = c(
          function () {
            return {
              binaryControlRenderer: n,
              disabledMessage: a,
              entry: i,
              isDisabled: l,
              queryString: s,
              ratio: d != null ? d : void 0,
            };
          },
          [n, a, i, l, s, d],
        );
      return u.jsx(r("GeoPrivateSearchableSelectorItemContext").Provider, {
        value: p,
        children: u.jsx(
          "div",
          babelHelpers.extends({}, (e || (e = r("stylex"))).props(m), {
            children: o(i),
          }),
        ),
      });
    }
    _.displayName = _.name + " [from " + i.id + "]";
    function f(e) {
      var t = e.getPhoto(),
        n = r("isTruthy")(t) ? u.jsx(r("Image.react"), { src: t }) : null;
      return u.jsx(r("GeoBaseSelectorCategoryItem.react"), {
        description: e.getSubtitle(),
        label: e.getTitle(),
        media: u.jsx(r("GeoMediaItem.react"), {
          fit: "contain",
          media: n,
          ratio: "circle",
        }),
        truncate: "both",
      });
    }
    f.displayName = f.name + " [from " + i.id + "]";
    function g(e) {
      var t = e.getPhoto(),
        n = r("isTruthy")(t) ? u.jsx(r("Image.react"), { src: t }) : null;
      return u.jsx(r("GeoBaseSearchableSelectorItem.react"), {
        description: e.getSubtitle(),
        label: e.getTitle(),
        media: n,
        truncate: "both",
      });
    }
    g.displayName = g.name + " [from " + i.id + "]";
    function h(t) {
      var n = t.children,
        o = r("useGeoTheme")(),
        a = o.selectSpacing,
        i = a({
          context: "container",
          bounds: "internal",
          relation: "component",
        });
      return u.jsx(r("GeoBaseText.react"), {
        color: "placeholder",
        size: "value",
        children: u.jsx(
          "div",
          babelHelpers.extends({}, (e || (e = r("stylex"))).props(i), {
            children: n,
          }),
        ),
      });
    }
    ((h.displayName = h.name + " [from " + i.id + "]"),
      (l.getGeoComplexSelectorListRenderer = d));
  },
  98,
);
