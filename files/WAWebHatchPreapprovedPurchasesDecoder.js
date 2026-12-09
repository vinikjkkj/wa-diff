__d(
  "WAWebHatchPreapprovedPurchasesDecoder",
  ["WALogger", "WAWebHatchJsonReaders"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = 864e13;
    function u(e) {
      var t, n;
      if (
        !o("WAWebHatchJsonReaders").isObject(e) ||
        o("WAWebHatchJsonReaders").readBool(e, "ok") === !1
      )
        return null;
      var r =
        (t = o("WAWebHatchJsonReaders").readObject(e, "result")) != null
          ? t
          : e;
      return c(
        (n = o("WAWebHatchJsonReaders").readArray(r, "items")) != null ? n : [],
      );
    }
    function c(t) {
      var n = new Map(),
        r = 0;
      for (var a of t) {
        var i = o("WAWebHatchJsonReaders").readObject(
          a,
          "purchase_preapproval_details",
        );
        if (!(i == null && o("WAWebHatchJsonReaders").isObject(a))) {
          var l = d(a, i);
          l == null ? r++ : n.has(l.id) || n.set(l.id, l);
        }
      }
      return (
        r > 0 &&
          o("WALogger").WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "hatch-preapproved-purchases: dropped count=",
                "",
              ])),
            r,
          ),
        Array.from(n.values())
      );
    }
    function d(e, t) {
      var n,
        r = _(e, "permission_id"),
        a = _(e, "kind"),
        i = p(e),
        l = _(t, "instructions"),
        s = (n = _(t, "title")) != null ? n : l;
      if (r == null || a == null || i == null || s == null) return null;
      var u = o("WAWebHatchJsonReaders").readObject(t, "max_total");
      return {
        id: r,
        kind: a,
        title: s,
        instructions: l,
        expiresAtMs: i,
        rows: o("WAWebHatchJsonReaders")
          .readObjects(t, "rows")
          .map(function (e) {
            return m(e);
          }),
        maxTotal: {
          label: o("WAWebHatchJsonReaders").readTrimmedString(u, "label"),
          value: o("WAWebHatchJsonReaders").readTrimmedString(u, "value"),
          caption: _(u, "caption"),
        },
      };
    }
    function m(e) {
      return {
        kind: (function (e) {
          return e === "sign_in"
            ? "sign_in"
            : e === "payment"
              ? "payment"
              : e === "expiry"
                ? "expiry"
                : "unknown";
        })(o("WAWebHatchJsonReaders").readString(e, "kind")),
        title: _(e, "title"),
        text: o("WAWebHatchJsonReaders").readTrimmedString(e, "text"),
      };
    }
    function p(e) {
      var t = o("WAWebHatchJsonReaders").readNumber(e, "expires_at_ms");
      return t != null && Math.abs(t) <= s ? t : null;
    }
    function _(e, t) {
      return o("WAWebHatchJsonReaders").trimToNull(
        o("WAWebHatchJsonReaders").readStringOrEmpty(e, t),
      );
    }
    l.decodeHatchPreapprovedPurchasePage = u;
  },
  98,
);
