__d(
  "WAWebHatchShoppingInitialDetails",
  [
    "WAWebHatchShoppingApi",
    "WAWebHatchShoppingData",
    "WAWebHatchShoppingInitialSelections",
  ],
  function (t, n, r, o, a, i, l) {
    async function e(e, t) {
      var n = await o("WAWebHatchShoppingApi").readProductDetails(e, t);
      if (n.kind !== "Ok") return { result: n, initialSelection: null };
      var r = o(
          "WAWebHatchShoppingInitialSelections",
        ).getShoppingInitialSelections(n.details),
        a = o("WAWebHatchShoppingData").resolveShoppingVariant(n.details, r);
      if (a == null || a.id === n.details.id)
        return {
          result: n,
          initialSelection: {
            selections: r,
            details: n.details,
            selectionFailure: null,
            autoSelectedAlternate: !1,
          },
        };
      var i = await o("WAWebHatchShoppingApi").readProductDetails(e, t, a.id);
      return i.kind === "Stale"
        ? { result: i, initialSelection: null }
        : { result: n, initialSelection: s(n.details, r, a.id, i) };
    }
    function s(e, t, n, r) {
      var a,
        i =
          r.kind === "Ok" &&
          r.details.seed === e.seed &&
          r.details.id === n &&
          ((a = o("WAWebHatchShoppingData").resolveShoppingVariant(
            r.details,
            t,
          )) == null
            ? void 0
            : a.id) === n;
      return {
        selections: t,
        details: i && r.kind === "Ok" ? r.details : null,
        selectionFailure: i ? null : "Failed",
        autoSelectedAlternate: !0,
      };
    }
    l.readInitialShoppingDetails = e;
  },
  98,
);
