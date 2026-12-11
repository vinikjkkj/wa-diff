__d(
  "WAWebHatchShoppingInitialDetails",
  [
    "WALogger",
    "WAWebHatchShoppingApi",
    "WAWebHatchShoppingData",
    "WAWebHatchShoppingInitialSelections",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    async function s(e, t) {
      if (
        !("kind" in t) &&
        o("WAWebHatchShoppingApi").isOrdinaryShoppingBrowserProduct(e)
      ) {
        var n = await o("WAWebHatchShoppingApi").readBrowserProductDetails(
          e,
          t,
        );
        return (
          u(n.kind, t),
          {
            result: { kind: "Unavailable" },
            initialSelection: null,
            browserDetails: n.kind === "Ok" ? n.details : null,
          }
        );
      }
      var r = await o("WAWebHatchShoppingApi").readProductDetails(e, t);
      if (r.kind !== "Ok")
        return (u(r.kind, t), { result: r, initialSelection: null });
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
        : { result: r, initialSelection: c(r.details, a, i.id, l) };
    }
    function u(t, n) {
      var r;
      (t === "Failed" || t === "ReadFailed") &&
        !((r = n.signal) != null && r.aborted) &&
        n.isViewCurrent() &&
        o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "hatch-shopping: initial details failed outcome=",
                "; using product card",
              ])),
            t,
          )
          .sendLogs("hatch-shopping-detail-seed-fallback");
    }
    function c(e, t, n, r) {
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
        selectionFailure: i ? null : d(r),
        autoSelectedAlternate: !0,
      };
    }
    function d(e) {
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "Failed" &&
          "unavailableReason" in e
        ) {
          var t = e.unavailableReason;
          return t != null ? t : "Failed";
        }
        return "Failed";
      })(e);
    }
    ((l.readInitialShoppingDetails = s), (l.getShoppingVariantReadFailure = d));
  },
  98,
);
