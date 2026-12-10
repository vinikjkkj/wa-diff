__d(
  "WAWebThreadLoggingBiz",
  [
    "WALogger",
    "WAWebThreadLoggingFalco",
    "WAWebWamEnumBizCatalogType",
    "WamThreadInteractionDataBizFalcoEvent",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    async function s(t) {
      try {
        await Promise.all(t.map(u));
      } catch (t) {
        o("WALogger")
          .ERROR(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "ctlv2: error uploading Biz Falco event",
              ])),
          )
          .catching(r("getErrorSafe")(t))
          .sendLogs("thread-logging-biz-upload-failure");
      }
    }
    function u(e) {
      var t = c(e);
      return o("WAWebThreadLoggingFalco").logThreadInteractionFalcoEvent(
        r("WamThreadInteractionDataBizFalcoEvent"),
        function () {
          return t;
        },
      );
    }
    function c(e) {
      var t = e.event,
        n = e.threadDs,
        r = e.threadId;
      return {
        thread_ds: n,
        thread_id: r,
        biz_ai_suggested_replies_seen: t.bizAiSuggestedRepliesSeen,
        biz_ai_suggested_replies_sent_with_edits:
          t.bizAiSuggestedRepliesSentWithEdits,
        biz_ai_suggested_replies_sent_without_edits:
          t.bizAiSuggestedRepliesSentWithoutEdits,
        biz_catalog_type: d(t.bizCatalogType),
        chat_origins: t.chatOrigins,
        commerce_msgs_received: t.commerceMsgsReceived,
        commerce_msgs_sent: t.commerceMsgsSent,
        is_commerce_viewed: t.isCommerceViewed,
        is_cta_on_pdp_clicked: t.isCtaOnPdpClicked,
        is_user_agent: t.isUserAgent,
        orders_sent: t.ordersSent,
        pdp_inquiries_sent: t.pdpInquiriesSent,
        pdp_views: t.pdpViews,
      };
    }
    function d(e) {
      if (e === "shop")
        return o("WAWebWamEnumBizCatalogType").BIZ_CATALOG_TYPE.SHOPS;
      if (e === "native")
        return o("WAWebWamEnumBizCatalogType").BIZ_CATALOG_TYPE.NATIVE;
    }
    l.logThreadInteractionBizEvents = s;
  },
  98,
);
