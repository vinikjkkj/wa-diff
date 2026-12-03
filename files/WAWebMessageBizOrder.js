__d(
  "WAWebMessageBizOrder",
  [
    "fbt",
    "WAWebBizEntryPoint",
    "WAWebBizOrderPreview.react",
    "WAWebBusinessProfileUtils",
    "WAWebContactUtils",
    "WAWebDrawerManager",
    "WAWebEmojiText.react",
    "WAWebFrontendMsgGetters",
    "WAWebL10N",
    "WAWebMessageBubbleActions.react",
    "WAWebMessageLogQplEvents",
    "WAWebMessageMeta.react",
    "WAWebMessageSpacerText.react",
    "WAWebMessageTextBubble.react",
    "WAWebMsgCasts",
    "WAWebMsgCollection",
    "WAWebMsgGetters",
    "WAWebMsgType",
    "WAWebOrderCollection",
    "WAWebOrderDetailsActionCategory",
    "WAWebOrderDetailsActionsSmbWamEvent",
    "WAWebOrderGatingUtils",
    "WAWebOrderLogEvents",
    "WAWebProductCatalogContext",
    "WAWebProductCatalogSession",
    "WAWebProductDetailsFlowLoadable",
    "WAWebProtobufsE2E.pb",
    "WAWebSelfBusinessProfileLookup",
    "WAWebUserUtils",
    "WAWebWamEnumCatalogEntryPoint",
    "WAWebWamEnumOrderDetailsCreationAction",
    "nullthrows",
    "react",
    "useWAWebConversationPanelCanCompose",
    "useWAWebMsgValues",
    "useWAWebUIM",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u = e || (e = o("react")),
      c = {
        messageText: { width: "x1m258z3", marginBottom: "x12nagc", $$css: !0 },
      };
    function d(e) {
      var t = e.displayAuthor,
        n = e.msgKey,
        a = o("useWAWebMsgValues").useMsgValues(
          n,
          o("WAWebMsgCasts").castToOrderMsg,
          [
            o("WAWebMsgGetters").getSender,
            o("WAWebMsgGetters").getIsNewsletterMsg,
            o("WAWebMsgGetters").getMessage,
            o("WAWebFrontendMsgGetters").getRtl,
            o("WAWebFrontendMsgGetters").getDir,
            o("WAWebFrontendMsgGetters").getOrderStatus,
          ],
        ),
        i = a[0],
        l = a[1],
        d = a[2],
        m = a[3],
        p = a[4],
        _ = a[5],
        f = i != null && o("WAWebUserUtils").isMeAccount(i),
        g = r("useWAWebUIM")(),
        h = r("nullthrows")(
          o("WAWebFrontendMsgGetters").getMaybeChatByMsgKey(n, l),
          "Order bubble " + n.toString() + " rendered without its chat",
        ),
        y = r("useWAWebConversationPanelCanCompose")(h),
        C = y[0],
        b = function (t) {
          var e;
          if ((t && t.stopPropagation(), !!C)) {
            new (o(
              "WAWebOrderDetailsActionsSmbWamEvent",
            ).OrderDetailsActionsSmbWamEvent)({
              orderDetailsCreationAction: o(
                "WAWebWamEnumOrderDetailsCreationAction",
              ).ORDER_DETAILS_CREATION_ACTION.CLICK_VIEW_RECEIVED_CART,
              actionCategory: String(
                r("WAWebOrderDetailsActionCategory").RECEIVED_CART,
              ),
              orderDetailEntryPoint: String(r("WAWebBizEntryPoint").FROM_CART),
              hasCatalog: o("WAWebBusinessProfileUtils").hasCatalog(
                o("WAWebSelfBusinessProfileLookup").getSelfBusinessProfile(),
              ),
            }).commit();
            var a =
              (e = o("WAWebMsgCollection").MsgCollection.get(n)) == null
                ? void 0
                : e.safe();
            if (!(a == null || a.type !== o("WAWebMsgType").MSG_TYPE.ORDER)) {
              var i = a.orderId,
                l = a.sellerJid,
                s = a.token;
              if (i != null && l != null && s != null) {
                if (
                  o("WAWebOrderGatingUtils").isBuyerOrderRevampEnabled() &&
                  _ != null &&
                  _ !==
                    o("WAWebProtobufsE2E.pb").Message$OrderMessage$OrderStatus
                      .INQUIRY
                )
                  return;
                var c = o(
                  "WAWebProductCatalogContext",
                ).buildProductCatalogContext(
                  new (o("WAWebProductCatalogSession").ProductCatalogSession)(),
                  o("WAWebContactUtils").getMaybeBizPlatformForLogging(l),
                  o("WAWebWamEnumCatalogEntryPoint").CATALOG_ENTRY_POINT
                    .CATALOG_ENTRY_POINT_ORDER_MESSAGE,
                );
                (o("WAWebOrderLogEvents").logOrderMessageClick({
                  catalogContext: c,
                  catalogOwnerJid: l,
                }),
                  a.orderId != null &&
                    (o("WAWebMessageLogQplEvents").qplStartOrderView(
                      !!o("WAWebOrderCollection").OrderCollection.get(i),
                    ),
                    o("WAWebDrawerManager").DrawerManager.openDrawerRight(
                      u.jsx(
                        o("WAWebProductDetailsFlowLoadable")
                          .ProductDetailsFlowLoadable,
                        {
                          chat: h,
                          orderMessage: a,
                          orderId: i,
                          token: s,
                          userIsCartOwner: f,
                          sellerJid: l,
                        },
                      ),
                      { transition: "slide-left", uim: g, newDrawerContext: c },
                    )));
              }
            }
          }
        },
        v = u.jsx(o("WAWebEmojiText.react").EmojiText, {
          text: d,
          dirMismatch: m !== r("WAWebL10N").isRTL(),
          direction: p,
          inferLinesDirection: !0,
        }),
        S = u.jsx("div", {
          className: "x10l6tqk xtijo5x x1ey2m1c",
          children: u.jsx(o("WAWebMessageMeta.react").Meta, { msgKey: n }),
        }),
        R = function () {
          return o("WAWebOrderGatingUtils").isSellerOrderRevampEnabled()
            ? _ == null ||
                _ ===
                  o("WAWebProtobufsE2E.pb").Message$OrderMessage$OrderStatus
                    .INQUIRY
            : !0;
        },
        L = o("WAWebOrderGatingUtils").isBuyerOrderRequestVariantEnabled()
          ? s._(/*BTDS*/ "")
          : s._(/*BTDS*/ ""),
        E = o("WAWebOrderGatingUtils").isSellerOrderRevampEnabled()
          ? s._(/*BTDS*/ "")
          : s._(/*BTDS*/ ""),
        k = u.jsx(o("WAWebMessageBubbleActions.react").BubbleActions, {
          items: [{ label: f ? L : E, testid: "view-cart-button", onClick: b }],
        });
      return u.jsxs(r("WAWebMessageTextBubble.react"), {
        msgKey: n,
        displayAuthor: t,
        hideMeta: !0,
        children: [
          u.jsx("div", {
            className: "x1198e8h x1lxpwgx xzueoph xw01apr",
            children: u.jsx(o("WAWebBizOrderPreview.react").OrderPreview, {
              msgKey: n,
              onClick: b,
            }),
          }),
          u.jsxs(r("WAWebMessageSpacerText.react"), {
            msgKey: n,
            "data-id": n,
            xstyle: c.messageText,
            children: [v, S],
          }),
          C && R() && k,
        ],
      });
    }
    ((d.displayName = d.name + " [from " + i.id + "]"), (l.default = d));
  },
  226,
);
