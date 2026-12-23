__d(
  "WAWebLabelsDropdownLabelState",
  ["WAWebLabelCollection", "WAWebListUtils", "WAWebSchemaLabel"],
  function (t, n, r, o, a, i, l) {
    function e(e, t, n) {
      var r = new Set(e != null ? e : []),
        a = {};
      return (
        n.forEach(function (e) {
          a[e.id] =
            e.type === o("WAWebSchemaLabel").ListType.FAVORITES
              ? t === !0
              : r.has(e.id);
        }),
        a
      );
    }
    function s(e, t) {
      e.listType !== o("WAWebSchemaLabel").ListType.FAVORITES &&
        o("WAWebLabelCollection").LabelCollection.addOrRemoveLabelsMD([e], [t]);
    }
    function u(e, t) {
      var n;
      return t
        ? (n = o("WAWebListUtils").getPresetListLocalizedName(e.type)) == null
          ? void 0
          : n.toString()
        : void 0;
    }
    function c(e) {
      var t;
      return (
        ((t = o("WAWebLabelCollection").LabelCollection.get(e)) == null
          ? void 0
          : t.type) === o("WAWebSchemaLabel").ListType.FAVORITES
      );
    }
    function d(e) {
      return c(e.id)
        ? babelHelpers.extends({}, e, {
            listType: o("WAWebSchemaLabel").ListType.FAVORITES,
          })
        : e;
    }
    ((l.getOpenLabelState = e),
      (l.writeToggleInMemory = s),
      (l.getRowNameOverride = u),
      (l.isFavoritesList = c),
      (l.toLabelWrite = d));
  },
  98,
);
