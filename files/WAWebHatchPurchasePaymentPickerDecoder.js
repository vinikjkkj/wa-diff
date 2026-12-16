__d(
  "WAWebHatchPurchasePaymentPickerDecoder",
  ["WAWebHatchJsonReaders"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      if (o("WAWebHatchJsonReaders").readString(e, "approval_id") !== t)
        return null;
      var n = o("WAWebHatchJsonReaders").readObject(e, "saved_cards"),
        r = o("WAWebHatchJsonReaders").readObject(e, "wallet"),
        a = c(e, "title"),
        i = c(n, "label"),
        l = o("WAWebHatchJsonReaders").readBool(n, "selected"),
        u = o("WAWebHatchJsonReaders").readArray(r, "options");
      return a == null || i == null || l == null || u == null
        ? null
        : {
            approvalId: t,
            title: a,
            savedCards: { heading: c(n, "heading"), label: i, selected: l },
            wallet: { heading: c(r, "heading"), options: s(u) },
          };
    }
    function s(e) {
      var t = new Set(),
        n = [];
      for (var r of e) {
        var o = u(r);
        o != null && !t.has(o.id) && (t.add(o.id), n.push(o));
      }
      return n;
    }
    function u(e) {
      var t = o("WAWebHatchJsonReaders").readNonEmptyString(e, "id"),
        n = c(e, "title");
      if (t == null || n == null) return null;
      var r = o("WAWebHatchJsonReaders").readBool(e, "disabled") === !0;
      return {
        id: t,
        title: n,
        subtitle: c(e, "subtitle"),
        icon: o("WAWebHatchJsonReaders").trimToNull(
          o("WAWebHatchJsonReaders").readStringOrEmpty(e, "icon"),
        ),
        cardBrand: o("WAWebHatchJsonReaders").trimToNull(
          o("WAWebHatchJsonReaders").readStringOrEmpty(e, "card_brand"),
        ),
        selected:
          o("WAWebHatchJsonReaders").readBool(e, "selected") === !0 && !r,
        disabled: r,
      };
    }
    function c(e, t) {
      return o("WAWebHatchJsonReaders").nonBlank(
        o("WAWebHatchJsonReaders").readString(e, t),
      );
    }
    l.decodeHatchPurchasePaymentPicker = e;
  },
  98,
);
