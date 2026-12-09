__d(
  "WAWebContactsAndGroupsGridLayout",
  ["WAWebContactsAndGroupsGridLayout.stylex.const"],
  function (t, n, r, o, a, i, l) {
    var e =
      o("WAWebContactsAndGroupsGridLayout.stylex.const").gridLayout
        .cardHeightPx +
      o("WAWebContactsAndGroupsGridLayout.stylex.const").gridLayout.gapPx;
    function s(e) {
      return Math.max(
        1,
        Math.floor(
          (e +
            o("WAWebContactsAndGroupsGridLayout.stylex.const").gridLayout
              .gapPx) /
            (o("WAWebContactsAndGroupsGridLayout.stylex.const").gridLayout
              .cardMinWidthPx +
              o("WAWebContactsAndGroupsGridLayout.stylex.const").gridLayout
                .gapPx),
        ),
      );
    }
    function u(e, t) {
      for (var n = [], r = 0; r < e.length; r += t) n.push(e.slice(r, r + t));
      return n;
    }
    function c(e, t, n) {
      var r = d(n.key, n.isRTL),
        o = n.isCtrl ? null : t.row;
      return r === "next"
        ? m(e, t)
        : r === "previous"
          ? p(e, t)
          : r === "down"
            ? _(e, t.row + 1, t.column)
            : r === "up"
              ? _(e, t.row - 1, t.column)
              : r === "start"
                ? _(e, o != null ? o : 0, 0)
                : r === "end"
                  ? _(e, o != null ? o : e.length - 1, 1 / 0)
                  : r === null
                    ? null
                    : (function () {
                        throw Error(
                          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                            r,
                        );
                      })();
    }
    function d(e, t) {
      return e === "ArrowRight"
        ? t
          ? "previous"
          : "next"
        : e === "ArrowLeft"
          ? t
            ? "next"
            : "previous"
          : e === "ArrowDown"
            ? "down"
            : e === "ArrowUp"
              ? "up"
              : e === "Home"
                ? "start"
                : e === "End"
                  ? "end"
                  : null;
    }
    function m(e, t) {
      var n = t.column,
        r = t.row;
      return n + 1 < e[r]
        ? { column: n + 1, row: r }
        : r + 1 < e.length
          ? { column: 0, row: r + 1 }
          : null;
    }
    function p(e, t) {
      var n = t.column,
        r = t.row;
      return n > 0
        ? { column: n - 1, row: r }
        : r > 0
          ? { column: e[r - 1] - 1, row: r - 1 }
          : null;
    }
    function _(e, t, n) {
      return t < 0 || t >= e.length
        ? null
        : { column: Math.min(n, e[t] - 1), row: t };
    }
    ((l.GRID_ROW_PITCH = e),
      (l.getGridColumnCount = s),
      (l.getGridRows = u),
      (l.getGridMove = c));
  },
  98,
);
