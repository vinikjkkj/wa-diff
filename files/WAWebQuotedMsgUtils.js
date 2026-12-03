__d(
  "WAWebQuotedMsgUtils",
  [
    "fbt",
    "WAWebBizOrderDetailsParams",
    "WAWebBrazilPixKeyFormattingUtils",
    "WAWebCurrencyUtils",
    "WAWebFormatMsgText",
    "WAWebFormatMsgTextUtils",
    "WAWebForwardedBotMaskedText",
    "WAWebInteractiveMessagesNativeFlowName",
    "WAWebMsgCollection",
    "WAWebMsgType",
    "WAWebMusicParsingUtils",
    "WAWebOrderDetailProductLabel",
    "WAWebOrderDetails",
    "WAWebProductCatalogCatalogConstants",
    "WAWebRichResponsePreviewText",
    "WAWebStringTruncation",
    "WAWebUserPrefsTypes",
    "WAWebVcardGetNameFromParsed",
    "fbs",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e = ["conversation", "starred", "msgInfo"],
      u = { EXPLICIT: 0, AUTO: 1 };
    function c(e) {
      if (e.type === o("WAWebMsgType").MSG_TYPE.RICH_RESPONSE) {
        var t = e.unsafe(),
          n = o("WAWebForwardedBotMaskedText").getMaskedForwardedBotCopyText(t);
        if (n != null) return n;
        var a = o("WAWebRichResponsePreviewText").getRichResponseImageQuoteText(
          t,
        );
        if (a != null)
          return o(
            "WAWebFormatMsgTextUtils",
          ).unformatTextWithSpoilerReplacement(t, a, {});
      }
      switch (e.type) {
        case o("WAWebMsgType").MSG_TYPE.DOCUMENT:
          return e.isVcardOverMmsDocument
            ? p(e)
            : r("WAWebFormatMsgText")({ msg: e.unsafe() });
        case o("WAWebMsgType").MSG_TYPE.MULTI_VCARD:
          return m(e);
        case o("WAWebMsgType").MSG_TYPE.MUSIC:
          return d(e);
        case o("WAWebMsgType").MSG_TYPE.PRODUCT:
          return _(e);
        case o("WAWebMsgType").MSG_TYPE.NATIVE_FLOW:
        case o("WAWebMsgType").MSG_TYPE.INTERACTIVE:
          return e.nativeFlowName ===
            r("WAWebInteractiveMessagesNativeFlowName").ORDER_DETAILS ||
            e.nativeFlowName ===
              r("WAWebInteractiveMessagesNativeFlowName").PAYMENT_INFO
            ? f(e)
            : r("WAWebFormatMsgText")({ msg: e.unsafe() });
        default:
          return r("WAWebFormatMsgText")({ msg: e.unsafe() });
      }
    }
    function d(e) {
      var t;
      return (t = o("WAWebMusicParsingUtils").getQuotedMusicTitle(
        e.musicData,
      )) != null
        ? t
        : r("WAWebFormatMsgText")({ msg: e.unsafe() });
    }
    function m(e) {
      var t = e.vcardList.length;
      return t > 0
        ? s._(/*BTDS*/ "", [s._plural(t, "count")])
        : s._(/*BTDS*/ "");
    }
    function p(e) {
      var t;
      if (e.mediaData.parsedVcards) {
        var n = e.mediaData.parsedVcards;
        return n.length > 1
          ? s._(/*BTDS*/ "", [s._plural(n.length, "count")]).toString()
          : o("WAWebVcardGetNameFromParsed").vcardGetNameFromParsed(n[0]) ||
              r("fbs")._(/*BTDS*/ "").toString();
      } else if (e.pageCount != null)
        return s._(/*BTDS*/ "", [s._plural(e.pageCount, "count")]).toString();
      return (
        ((t = e.mediaData) == null ? void 0 : t.filename) ||
        r("fbs")._(/*BTDS*/ "").toString()
      );
    }
    function _(e) {
      var t = e.currencyCode,
        n = e.description,
        r = e.priceAmount1000,
        a = e.salePriceAmount1000,
        i = e.title,
        l;
      if (t != null && r != null) {
        var s = function (n) {
          return o("WAWebCurrencyUtils").formatAmount1000({
            amount: n,
            currency: t,
          });
        };
        l = a != null ? s(a) + " ~" + s(r) + "~" : s(r);
      } else
        n != null &&
          n !== "" &&
          (l = o("WAWebStringTruncation").truncateAtCodepoints(
            n,
            o("WAWebProductCatalogCatalogConstants")
              .MAX_REPLY_PRODUCT_DESC_LENGTH,
          ));
      return [
        o("WAWebStringTruncation").truncateAtCodepoints(
          i,
          o("WAWebProductCatalogCatalogConstants")
            .MAX_REPLY_PRODUCT_TITLE_LENGTH,
        ),
        l,
      ]
        .filter(Boolean)
        .join("\n");
    }
    function f(e) {
      var t = o("WAWebOrderDetails").getOrderInfo(e);
      if (t == null) return "";
      var n = t.buttonName;
      if (n === "payment_info") {
        var r,
          a,
          i,
          l = s._(/*BTDS*/ ""),
          u = t.paymentSettings,
          c =
            u == null || (r = u.at(0)) == null
              ? void 0
              : r[
                  o("WAWebBizOrderDetailsParams").PaymentSettingType
                    .PIX_STATIC_CODE
                ],
          d = (a = c == null ? void 0 : c.merchant_name) != null ? a : "",
          m = (i = c == null ? void 0 : c.key) != null ? i : "",
          p = o("WAWebUserPrefsTypes").PixKeyType.cast(
            c == null ? void 0 : c.key_type,
          );
        return (
          d +
          "\n" +
          l.toString() +
          ": " +
          o("WAWebBrazilPixKeyFormattingUtils").getFormattedPixKey(m, p)
        );
      }
      return t.items.length === 0
        ? o("WAWebCurrencyUtils").formatAmount({
            amount: t.totalAmount,
            currency: t.currency,
          })
        : o("WAWebOrderDetailProductLabel").getOrderDetailProductLabel(
            t.items,
          ) +
            "\n" +
            s
              ._(/*BTDS*/ "", [
                s._param("order_items_quantity", t.quantity),
                s._param(
                  "order_total_price",
                  o("WAWebCurrencyUtils").formatAmount({
                    amount: t.totalAmount,
                    currency: t.currency,
                  }),
                ),
              ])
              .toString();
    }
    function g(t) {
      return t != null && e.includes(t) ? 58 : 79;
    }
    function h(e) {
      return o("WAWebMsgCollection").MsgCollection.byThreadId([e]).length;
    }
    ((l.QuotedType = u),
      (l.formatQuotedMsg = c),
      (l.formatMultiVcardText = m),
      (l.formatVcardOverMmsText = p),
      (l.formatProductText = _),
      (l.getImageSize = g),
      (l.getMessagesCountByThreadId = h));
  },
  226,
);
