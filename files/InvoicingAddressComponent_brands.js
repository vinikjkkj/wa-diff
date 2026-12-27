__d(
  "InvoicingAddressComponent.brands",
  [
    "ix",
    "BillingHubInvoicingMonthEndStrings",
    "BusinessAddressUtils",
    "BusinessMonthEndConfig",
    "GeoBaseText.react",
    "GeoButton.react",
    "Image.react",
    "geoMargin",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react"));
    function c(e) {
      var t = e.address,
        n = e.addressLabel,
        a = e.editButtonDisableMessage,
        i = e.editButtonLabel,
        l = e.hideEditButton,
        c = e.isEditButtonDisabled,
        d = e.onEditButtonClick,
        m = e.showAddress;
      if (!m || t == null) return null;
      var p = c,
        _ = a;
      return (
        !p &&
          r("BusinessMonthEndConfig").is_month_end &&
          ((p = !0),
          (_ = o(
            "BillingHubInvoicingMonthEndStrings",
          ).getDisabledMessageIfBlockedForMonthEnd(
            o("BillingHubInvoicingMonthEndStrings").MODIFY_THIS_ADDRESS,
            r("BusinessMonthEndConfig").is_month_end,
          ))),
        u.jsxs("div", {
          className:
            "x78zum5 x1q0g3np x1qughib x1iorvi4 xyri2b xjkvuk6 x1c1uobl",
          children: [
            u.jsxs("div", {
              children: [
                u.jsx(r("GeoBaseText.react"), {
                  color: "heading",
                  display: "block",
                  size: "value",
                  weight: "bold",
                  xstyle: r("geoMargin").bottom4,
                  children: n,
                }),
                u.jsxs("div", {
                  children: [
                    u.jsx(r("GeoBaseText.react"), {
                      color: "value",
                      display: "block",
                      size: "accent",
                      children: o(
                        "BusinessAddressUtils",
                      ).formatSingleLineAddress(t),
                    }),
                    u.jsx(r("GeoBaseText.react"), {
                      color: "placeholder",
                      display: "block",
                      size: "accent",
                      children: o("BusinessAddressUtils").formatTaxID(t),
                    }),
                  ],
                }),
              ],
            }),
            l === !0
              ? null
              : u.jsx("div", {
                  children: u.jsx(r("GeoButton.react"), {
                    "data-testid": void 0,
                    disabledMessage: _,
                    icon: u.jsx(r("Image.react"), { src: s("490351") }),
                    isDisabled: p,
                    label: i,
                    onClick: d,
                  }),
                }),
          ],
        })
      );
    }
    ((c.displayName = c.name + " [from " + i.id + "]"), (l.default = c));
  },
  98,
);
