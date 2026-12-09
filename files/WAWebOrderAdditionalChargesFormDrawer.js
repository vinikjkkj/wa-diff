__d(
  "WAWebOrderAdditionalChargesFormDrawer",
  [
    "fbt",
    "WAWebCurrencyUtils",
    "WAWebDrawer.react",
    "WAWebDrawerHeader.react",
    "WAWebDrawerSection.react",
    "WAWebOrderAdditionalChargesTextInput",
    "WAWebOrderConfirmDiscardModal",
    "WAWebOrderDetailErrorUtils",
    "WAWebOrderDetailMathDefaultOffset",
    "WAWebOrderDetailMathPercentageSymbol",
    "WAWebOrderTotalPrice",
    "WAWebRichTextField.react",
    "WDSDialogBridge",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u = e || (e = o("react")),
      c = e,
      d = c.useMemo,
      m = c.useState,
      p = {
        paddingAll16: {
          paddingTop: "x1p57kb1",
          paddingInlineEnd: "xvtqlqk",
          paddingBottom: "xvpt6g3",
          paddingInlineStart: "xdx6fka",
          $$css: !0,
        },
      };
    function _(e) {
      var t = e.additionalCharges,
        n = e.currency,
        a = e.onApply,
        i = e.onBack,
        l = e.subtotal,
        c = (t == null ? void 0 : t.discountText) || "",
        _ = m(c),
        f = _[0],
        g = _[1],
        h = (t == null ? void 0 : t.taxText) || "",
        y = m(h),
        C = y[0],
        b = y[1],
        v = (t == null ? void 0 : t.shippingText) || "",
        S = m(v),
        R = S[0],
        L = S[1],
        E =
          (t == null ? void 0 : t.discountType) ||
          o("WAWebOrderDetailMathPercentageSymbol").PERCENTAGE_SYMBOL,
        k = m(E),
        I = k[0],
        T = k[1],
        D =
          (t == null ? void 0 : t.taxType) ||
          o("WAWebOrderDetailMathPercentageSymbol").PERCENTAGE_SYMBOL,
        x = m(D),
        $ = x[0],
        P = x[1],
        N = s._(/*BTDS*/ ""),
        M = s._(/*BTDS*/ ""),
        w = l / o("WAWebOrderDetailMathDefaultOffset").DEFAULT_OFFSET,
        A = d(
          function () {
            return o("WAWebOrderDetailErrorUtils").additionalChargeErrorHandler(
              {
                currency: n,
                enablePercentValueCheck: !0,
                fieldType: I,
                label: N,
                maxFlatValue: w,
                value: f,
              },
            );
          },
          [n, I, f, N, w],
        ),
        F = d(
          function () {
            return o("WAWebOrderDetailErrorUtils").additionalChargeErrorHandler(
              {
                currency: n,
                enablePercentValueCheck: !0,
                fieldType: $,
                label: M,
                maxFlatValue: w,
                value: C,
              },
            );
          },
          [n, $, C, M, w],
        ),
        O = d(
          function () {
            return o("WAWebOrderDetailErrorUtils").additionalChargeErrorHandler(
              { currency: n, value: R },
            );
          },
          [n, R],
        ),
        B = [A, F, O].some(function (e) {
          return e;
        }),
        W = c !== f || h !== C || v !== R || E !== I || D !== $;
      return u.jsxs(r("WAWebDrawer.react"), {
        tsNavigationData: {
          surface: "unknown",
          viewName: "order-additional-charges",
        },
        children: [
          u.jsx(o("WAWebDrawerHeader.react").DrawerHeader, {
            title: s._(/*BTDS*/ ""),
            type: o("WAWebDrawerHeader.react").DRAWER_HEADER_TYPE.SMALL,
            onBack: W
              ? function () {
                  o("WDSDialogBridge").openWDSDialog(
                    u.jsx(r("WAWebOrderConfirmDiscardModal"), { onOK: i }),
                  );
                }
              : i,
            focusBackOrCancel: !0,
          }),
          u.jsxs(r("WAWebDrawerSection.react"), {
            xstyle: p.paddingAll16,
            children: [
              u.jsx(r("WAWebOrderAdditionalChargesTextInput"), {
                text: f,
                testid: "additional-charges-discount-input",
                label: N,
                symbol: I,
                currency: n,
                errorText: A,
                setText: g,
                setSymbol: T,
              }),
              u.jsx(o("WAWebRichTextField.react").RichTextField, {
                value: R,
                testid: "additional-charges-shipping-input",
                placeholder: s._(/*BTDS*/ "", [
                  s._param(
                    "currency_symbol",
                    o("WAWebCurrencyUtils").formatAmount1000ToParts(n, 0)
                      .symbol,
                  ),
                ]),
                onChange: function (t) {
                  return L(t.text);
                },
                theme: "small",
                maxLength: 10,
                customStyleThemes: [
                  o("WAWebRichTextField.react").TextInputCustomStyleThemes
                    .Desaturated,
                ],
                error: O,
              }),
              u.jsx(r("WAWebOrderAdditionalChargesTextInput"), {
                text: C,
                testid: "additional-charges-tax-input",
                label: M,
                symbol: $,
                currency: n,
                errorText: F,
                setText: b,
                setSymbol: P,
              }),
              u.jsx(o("WAWebOrderTotalPrice").OrderApplyChangesButton, {
                disabled: B,
                testid: "apply-additional-costs-button",
                title: s._(/*BTDS*/ ""),
                onClick: function () {
                  return a({
                    discountText: f,
                    discountType: I,
                    shippingText: R,
                    taxText: C,
                    taxType: $,
                  });
                },
              }),
            ],
          }),
        ],
      });
    }
    ((_.displayName = _.name + " [from " + i.id + "]"), (l.default = _));
  },
  226,
);
