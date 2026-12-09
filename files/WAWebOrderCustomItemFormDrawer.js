__d(
  "WAWebOrderCustomItemFormDrawer",
  [
    "fbt",
    "WAWebBizCartConstants",
    "WAWebCurrencyUtils",
    "WAWebDrawer.react",
    "WAWebDrawerBody.react",
    "WAWebDrawerHeader.react",
    "WAWebDrawerSection.react",
    "WAWebFlex.react",
    "WAWebFlexItem.react",
    "WAWebOrderConfirmDiscardModal",
    "WAWebOrderGatingUtils",
    "WAWebOrderTotalPrice",
    "WAWebProductModel",
    "WAWebRichTextField.react",
    "WAWebSelect.react",
    "WAWebSelectMenuItem.react",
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
      return (
        Number.isInteger(e) &&
        +e > 0 &&
        +e <= o("WAWebBizCartConstants").CART_ITEM_MAX_QUANTITY
      );
    }
    function f(e) {
      if (e == null) return "";
      var t = String(s._(/*BTDS*/ ""));
      return e.trim() === "" ? t : "";
    }
    function g(e, t) {
      if (t == null) return "";
      var n = String(s._(/*BTDS*/ ""));
      return t.trim() === "" ||
        !o("WAWebCurrencyUtils").validatePriceString(
          e,
          t,
          o("WAWebProductModel").MIN_PRICE,
          o("WAWebProductModel").MAX_PRICE,
        )
        ? n
        : "";
    }
    function h(e) {
      if (e == null) return "";
      var t = String(s._(/*BTDS*/ "")),
        n = Number(e);
      return _(n) ? "" : t;
    }
    function y(e) {
      var t = e.item,
        n = e.name,
        r = e.price,
        o = e.quantity,
        a = t != null && t.isQuantitySet ? Number(o) !== t.quantity : o != null;
      return (
        (t == null ? void 0 : t.name) !== n ||
        (t == null ? void 0 : t.price) !== r ||
        a
      );
    }
    function C(e) {
      var t,
        n,
        a = e.currency,
        i = e.customItem,
        l = e.eligibleCurrencies,
        c = e.onBack,
        C = e.onSaveCustomItem,
        b = m(i == null ? void 0 : i.name),
        v = b[0],
        S = b[1],
        R = m(
          Number.isInteger(i == null ? void 0 : i.price)
            ? String(Number(i == null ? void 0 : i.price) / 1e3)
            : null,
        ),
        L = R[0],
        E = R[1],
        k = m(i == null ? void 0 : i.price),
        I = k[0],
        T = k[1],
        D = m(i != null && i.isQuantitySet ? i.quantity : null),
        x = D[0],
        $ = D[1],
        P = m(i != null && i.isQuantitySet ? String(i.quantity) : null),
        N = P[0],
        M = P[1],
        w = m((t = i == null ? void 0 : i.currency) != null ? t : a),
        A = w[0],
        F = w[1],
        O = function (t) {
          S(t.text);
        },
        B = function (t) {
          var e = t.text,
            n = o("WAWebCurrencyUtils").valueFromString(a, e);
          (T(n), E(e));
        },
        W = function (t) {
          var e = t.text,
            n = e === "" ? null : Number(e);
          (_(n) || (n = null), $(n), M(e === "" ? null : e));
        },
        q = function () {
          var e = {
            currency: A,
            isQuantitySet: Number.isInteger(x),
            name: v,
            priceAmount1000: +I,
            quantity: x,
          };
          C(e);
        },
        U = d(
          function () {
            return f(v);
          },
          [v],
        ),
        V = d(
          function () {
            return g(a, L);
          },
          [a, L],
        ),
        H = d(
          function () {
            return h(N);
          },
          [N],
        ),
        G = y({ item: i, name: v, price: I, quantity: N }),
        z = function () {
          return v == null || L == null || (i && !G)
            ? !0
            : [U, V, H].some(function (e) {
                return e;
              });
        },
        j = function (t) {
          F(t);
        },
        K = o("WAWebOrderGatingUtils").isOrderContentOptimizationEnabled()
          ? s._(/*BTDS*/ "")
          : s._(/*BTDS*/ "");
      return u.jsxs(r("WAWebDrawer.react"), {
        tsNavigationData: { surface: "unknown", viewName: "order-custom-item" },
        children: [
          u.jsx(o("WAWebDrawerHeader.react").DrawerHeader, {
            title: i ? s._(/*BTDS*/ "") : s._(/*BTDS*/ ""),
            type: o("WAWebDrawerHeader.react").DRAWER_HEADER_TYPE.SMALL,
            onBack: G
              ? function () {
                  o("WDSDialogBridge").openWDSDialog(
                    u.jsx(r("WAWebOrderConfirmDiscardModal"), { onOK: c }),
                  );
                }
              : c,
            focusBackOrCancel: !0,
          }),
          u.jsx(r("WAWebDrawerBody.react"), {
            children: u.jsxs(r("WAWebDrawerSection.react"), {
              xstyle: p.paddingAll16,
              children: [
                u.jsx(o("WAWebRichTextField.react").RichTextField, {
                  testid: "custom-item-edit-name-input",
                  value: v,
                  placeholder: s._(/*BTDS*/ ""),
                  onChange: O,
                  theme: "small",
                  customStyleThemes: [
                    o("WAWebRichTextField.react").TextInputCustomStyleThemes
                      .Desaturated,
                  ],
                  maxLength: 150,
                  error: U,
                }),
                u.jsxs(o("WAWebFlex.react").FlexRow, {
                  align: "center",
                  children: [
                    u.jsx(r("WAWebFlexItem.react"), {
                      grow: 4,
                      children: u.jsx(
                        o("WAWebRichTextField.react").RichTextField,
                        {
                          testid: "custom-item-edit-price-input",
                          value: L,
                          placeholder: s._(/*BTDS*/ "", [
                            s._param(
                              "symbol",
                              o("WAWebCurrencyUtils").formatAmount1000ToParts(
                                A,
                                0,
                              ).symbol,
                            ),
                          ]),
                          onChange: B,
                          theme: "small",
                          maxLength: 30,
                          customStyleThemes: [
                            o("WAWebRichTextField.react")
                              .TextInputCustomStyleThemes.Desaturated,
                          ],
                          error: V,
                        },
                      ),
                    }),
                    ((n = l == null ? void 0 : l.length) != null ? n : 0) > 1 &&
                      u.jsx(r("WAWebFlexItem.react"), {
                        testid: "custom-item-edit-currency-flex-item",
                        children: u.jsx(o("WAWebSelect.react").Select, {
                          ariaRoleDescription:
                            "Currency selection in custom order item screen",
                          initialSelection: A,
                          width: 150,
                          onChange: j,
                          children: (l != null ? l : []).map(function (e) {
                            return u.jsx(
                              o("WAWebSelectMenuItem.react").SelectMenuItem,
                              {
                                optionId: e,
                                primary:
                                  e +
                                  " " +
                                  o("WAWebCurrencyUtils").formatLocalSymbol(e),
                              },
                              e,
                            );
                          }),
                        }),
                      }),
                  ],
                }),
                u.jsx(o("WAWebRichTextField.react").RichTextField, {
                  testid: "custom-item-edit-quantity-input",
                  value: N,
                  placeholder: s._(/*BTDS*/ ""),
                  onChange: W,
                  theme: "small",
                  maxLength: 30,
                  customStyleThemes: [
                    o("WAWebRichTextField.react").TextInputCustomStyleThemes
                      .Desaturated,
                  ],
                  error: H,
                }),
                u.jsx(o("WAWebOrderTotalPrice").OrderApplyChangesButton, {
                  title: i ? s._(/*BTDS*/ "") : K,
                  disabled: z(),
                  onClick: q,
                  testid: "save-custom-item-button",
                }),
              ],
            }),
          }),
        ],
      });
    }
    ((C.displayName = C.name + " [from " + i.id + "]"), (l.default = C));
  },
  226,
);
