__d(
  "WAWebHatchShoppingInitialState",
  ["WAWebHatchShoppingData"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t = e.details,
        n = e.initialSelection;
      return n != null
        ? n
        : {
            selections:
              t == null
                ? new Map()
                : o("WAWebHatchShoppingData").getShoppingSelections(t),
            details: t,
            selectionFailure: null,
            autoSelectedAlternate: !1,
          };
    }
    function s(e) {
      var t = e.dimension,
        n = e.selections,
        r = e.setAutomatic,
        o = e.value;
      n.get(t) !== o && r(!1);
    }
    function u(e) {
      var t = e.initialReadFailed,
        n = t === void 0 ? !1 : t,
        r = e.initialSelection,
        o = e.seed,
        a = e.selectedDetails,
        i = e.settling;
      return (
        i ||
        n ||
        (r.autoSelectedAlternate &&
          o.provider == null &&
          o.productType === "catalog" &&
          (a == null ? void 0 : a.id) !== o.productId &&
          (a == null ? void 0 : a.checkoutCreation) !== !0)
      );
    }
    function c(e) {
      var t,
        n = e.initialSelection,
        r = e.seed,
        o = e.selectedDetails;
      return n.autoSelectedAlternate && o == null
        ? babelHelpers.extends({}, r.product, {
            imageUrl: null,
            productUrl: null,
          })
        : (t = o == null ? void 0 : o.product) != null
          ? t
          : r.product;
    }
    function d(e) {
      var t = e.details,
        n = e.initialSelection;
      return n == null ? t : n.details;
    }
    function m(e) {
      var t, n;
      return {
        result: (t = e == null ? void 0 : e.result) != null ? t : null,
        initialSelection:
          (n = e == null ? void 0 : e.initialSelection) != null ? n : null,
      };
    }
    ((l.getShoppingInitialSelectionState = e),
      (l.clearShoppingAutomaticSelection = s),
      (l.getShoppingInitialActionSettling = u),
      (l.getShoppingInitialProduct = c),
      (l.getShoppingInitialPdpDetails = d),
      (l.getShoppingInitialReadState = m));
  },
  98,
);
