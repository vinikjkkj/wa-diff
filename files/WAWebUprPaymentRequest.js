__d(
  "WAWebUprPaymentRequest",
  [
    "WAWebInteractiveMessageType",
    "WAWebInteractiveMessagesNativeFlowName",
    "WAWebMsgType",
    "WAWebUprConstants",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t = e.additional_identifiers;
      return Array.isArray(t)
        ? t.flatMap(function (e) {
            var t = e == null ? void 0 : e.identifier_type,
              n = e == null ? void 0 : e.value;
            return typeof t == "string" &&
              t.trim() !== "" &&
              typeof n == "string" &&
              n.trim() !== ""
              ? [{ identifierType: t, value: n }]
              : [];
          })
        : [];
    }
    function s(t) {
      var n, a, i, l;
      if (
        t.type !== o("WAWebMsgType").MSG_TYPE.INTERACTIVE ||
        t.interactiveType !== r("WAWebInteractiveMessageType").NATIVE_FLOW ||
        t.nativeFlowName !==
          r("WAWebInteractiveMessagesNativeFlowName").ORDER_DETAILS ||
        !((n = t.interactivePayload) != null && n.buttons)
      )
        return null;
      var s =
        (a = t.interactivePayload.buttons[0]) == null
          ? void 0
          : a.buttonParamsJson;
      if (s == null) return null;
      var c;
      try {
        c = JSON.parse(s);
      } catch (e) {
        return null;
      }
      if (
        c[o("WAWebUprConstants").UprWireFields.PAYMENT_TYPE] !==
        o("WAWebUprConstants").UPR_PAYMENT_TYPE
      )
        return null;
      var d = c[o("WAWebUprConstants").UprWireFields.PAYMENT_SETTINGS];
      if (!Array.isArray(d) || d.length === 0) return null;
      var m = c[o("WAWebUprConstants").UprWireFields.TOTAL_AMOUNT],
        p =
          (m == null ? void 0 : m.value) != null &&
          (m == null ? void 0 : m.offset) != null
            ? m
            : null,
        _ = [];
      for (var f of d) {
        var g = f[o("WAWebUprConstants").UprWireFields.TYPE];
        if (g === o("WAWebUprConstants").UprPaymentSettingType.PAYMENT_LINK) {
          var h,
            y =
              (h = f[o("WAWebUprConstants").UprWireFields.PAYMENT_LINK]) == null
                ? void 0
                : h[o("WAWebUprConstants").UprWireFields.URI];
          y != null && y !== "" && _.push({ kind: "payment_link", uri: y });
        } else if (
          g === o("WAWebUprConstants").UprPaymentSettingType.PAYMENT_ACCOUNT
        ) {
          var C = f[o("WAWebUprConstants").UprWireFields.PAYMENT_ACCOUNT];
          if (
            (C == null
              ? void 0
              : C[o("WAWebUprConstants").UprWireFields.IDENTIFIER_VALUE]) !=
            null
          ) {
            var b, v;
            _.push({
              kind: "payment_account",
              accountType: C[o("WAWebUprConstants").UprWireFields.ACCOUNT_TYPE],
              identifierType:
                C[o("WAWebUprConstants").UprWireFields.IDENTIFIER_TYPE],
              identifierValue:
                C[o("WAWebUprConstants").UprWireFields.IDENTIFIER_VALUE],
              institutionName:
                (b =
                  C[o("WAWebUprConstants").UprWireFields.INSTITUTION_NAME]) !=
                null
                  ? b
                  : "",
              beneficiaryName:
                (v =
                  C[o("WAWebUprConstants").UprWireFields.BENEFICIARY_NAME]) !=
                null
                  ? v
                  : "",
              additionalIdentifiers: e(C),
            });
          }
        }
      }
      if (_.length === 0) return null;
      var S = c[o("WAWebUprConstants").UprWireFields.ORDER],
        R = Array.isArray(
          S == null ? void 0 : S[o("WAWebUprConstants").UprWireFields.ITEMS],
        )
          ? S[o("WAWebUprConstants").UprWireFields.ITEMS].map(function (e) {
              return {
                retailerId: e.retailer_id,
                name: e.name,
                amount: e.amount,
                quantity: e.quantity,
              };
            })
          : null;
      return {
        referenceId:
          (i = c[o("WAWebUprConstants").UprWireFields.REFERENCE_ID]) != null
            ? i
            : "",
        currency:
          (l = c[o("WAWebUprConstants").UprWireFields.CURRENCY]) != null
            ? l
            : "",
        totalAmount: p,
        paymentOptions: _,
        items: R,
        note: u(c[o("WAWebUprConstants").UprWireFields.ADDITIONAL_NOTE]),
      };
    }
    function u(e) {
      return typeof e == "string" && e.trim() !== "" ? e : null;
    }
    l.parseUprPaymentInfo = s;
  },
  98,
);
