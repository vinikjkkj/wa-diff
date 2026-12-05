__d(
  "WAWebHatchShoppingInitialDetails",
  [
    "WAWebHatchShoppingApi",
    "WAWebHatchShoppingData",
    "WAWebHatchShoppingInitialSelections",
  ],
  function (t, n, r, o, a, i, l) {
    async function e(e, t) {
      if (
        !("kind" in t) &&
        o("WAWebHatchShoppingApi").isOrdinaryShoppingBrowserProduct(e)
      ) {
        var n = await o("WAWebHatchShoppingApi").readBrowserProductDetails(
          e,
          t,
        );
        return {
          result: { kind: "Unavailable" },
          initialSelection: null,
          browserDetails: n.kind === "Ok" ? n.details : null,
        };
      }
      var r = await o("WAWebHatchShoppingApi").readProductDetails(e, t);
      if (r.kind !== "Ok") return { result: r, initialSelection: null };
      var a = o(
          "WAWebHatchShoppingInitialSelections",
        ).getShoppingInitialSelections(r.details),
        i = o("WAWebHatchShoppingData").resolveShoppingVariant(r.details, a);
      if (i == null || i.id === r.details.id)
        return {
          result: r,
          initialSelection: {
            selections: a,
            details: r.details,
            selectionFailure: null,
            autoSelectedAlternate: !1,
          },
        };
      var l = await o("WAWebHatchShoppingApi").readProductDetails(e, t, i.id);
      return l.kind === "Stale"
        ? { result: l, initialSelection: null }
        : { result: r, initialSelection: s(r.details, a, i.id, l) };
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
