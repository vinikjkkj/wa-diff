__d(
  "WAWebInteractiveHeader",
  [
    "WALogger",
    "WAWebBizBroadcastProRemoteMediaHeaderLoadable",
    "WAWebBizProduct",
    "WAWebBookingConfirmationHeader.react",
    "WAWebBrPaymentRequest",
    "WAWebBrazilPaymentState",
    "WAWebFrontendMsgGetters",
    "WAWebGetInteractiveHeaderAction",
    "WAWebInAppSignupConfirmationHeader.react",
    "WAWebInAppSignupPrompt",
    "WAWebInAppSignupPromptHeader.react",
    "WAWebInteractiveImageHeader",
    "WAWebInteractiveMessageHeaderMediaType",
    "WAWebInteractiveMessagesNativeFlowName",
    "WAWebInteractiveNativeFlowOrderHeader",
    "WAWebInteractiveTitleHeader",
    "WAWebMediaDataGetters",
    "WAWebMediaDocumentPreview",
    "WAWebMsgCasts",
    "WAWebMsgGetters",
    "WAWebMsgType",
    "WAWebNoop",
    "WAWebOrderDetails",
    "WAWebOrderStatus",
    "WAWebOrderStatusButton",
    "WAWebPaymentDetailsGating",
    "WAWebPaymentReminder",
    "WAWebPaymentReminderHeader.react",
    "WAWebPaymentRequestBubbleNote.react",
    "WAWebPaymentRequestHeader.react",
    "WAWebVideoPreview.react",
    "react",
    "stylex",
    "useWAWebConversationPanelCanCompose",
    "useWAWebIsBizBroadcastProChat",
    "useWAWebIsBlobInMemoryCache",
    "useWAWebIsMsgTrusted",
    "useWAWebMediaDataValues",
    "useWAWebMsgValues",
    "useWAWebOrderPaymentStatus",
    "useWAWebUIM",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = u || (u = o("react")),
      d = u.useEffect,
      m = {
        headerSpacing: {
          marginTop: "x1198e8h",
          marginInlineEnd: "x1lxpwgx",
          marginBottom: "xzueoph",
          marginInlineStart: "xw01apr",
          $$css: !0,
        },
        paymentRequestHeaderSpacing: {
          marginTop: "x1198e8h",
          marginInlineEnd: "x1lxpwgx",
          marginBottom: "x16pr9af",
          marginInlineStart: "xw01apr",
          $$css: !0,
        },
        paymentRequestCtaHeaderSpacing: {
          marginTop: "xdj266r",
          marginInlineEnd: "x18faa90",
          marginBottom: "xzueoph",
          marginInlineStart: "x137kccz",
          $$css: !0,
        },
        signupPromptHeaderSpacing: {
          marginTop: "xdj266r",
          marginInlineEnd: "x14z9mp",
          marginBottom: "xat24cr",
          marginInlineStart: "x1lziwak",
          $$css: !0,
        },
      },
      p = new Set();
    function _(t) {
      var n = o("useWAWebMsgValues").useMsgValues(t.msgKey, [
          o("WAWebMsgGetters").getIsNewsletterMsg,
        ]),
        r = n[0],
        a =
          o("WAWebFrontendMsgGetters").getMaybeChatByMsgKey(t.msgKey, r) !=
          null,
        i = t.msgKey.toString();
      return (
        d(
          function () {
            a ||
              p.has(i) ||
              (p.add(i),
              o("WALogger")
                .WARN(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "InteractiveHeader: no chat for the message key",
                    ])),
                )
                .sendLogs("interactive-header-missing-chat", {
                  skipFBLoggerReporting: !0,
                }));
          },
          [a, i],
        ),
        a ? c.jsx(f, babelHelpers.extends({}, t)) : null
      );
    }
    _.displayName = _.name + " [from " + i.id + "]";
    function f(e) {
      var t,
        n,
        a = e.displayType,
        i = e.headerRef,
        l = e.isMsgVisible,
        u = e.minTextHeight,
        d = e.msgKey,
        p = e.quotedMsg,
        _ = r("useWAWebUIM")(),
        f = o("useWAWebMsgValues").useMsgValues(
          d,
          o("WAWebMsgCasts").castToInteractiveMsg,
          [
            (n = o("WAWebMsgGetters")).getType,
            n.getNativeFlowName,
            n.getInteractiveType,
            n.getInteractivePayload,
            n.getNativeFlowButtons,
            n.getInteractiveHeader,
            n.getIsFromTemplate,
            n.getLocal,
            n.getPmCampaignId,
            n.getIsNewsletterMsg,
            o("WAWebFrontendMsgGetters").getMediaData,
          ],
        ),
        C = f[0],
        b = f[1],
        v = f[2],
        S = f[3],
        R = f[4],
        L = f[5],
        E = f[6],
        k = f[7],
        I = f[8],
        T = f[9],
        D = f[10],
        x = o("WAWebFrontendMsgGetters").getChatByMsgKey(d, T),
        $ = r("useWAWebIsBizBroadcastProChat")(x.id),
        P = r("useWAWebConversationPanelCanCompose")(x),
        N = P[0],
        M = r("useWAWebIsMsgTrusted")(d),
        w = o("WAWebOrderDetails").getOrderInfoFor({
          interactivePayload: S,
          interactiveType: v,
          nativeFlowButtons: R,
          nativeFlowName: b,
          type: C,
        }),
        A = o("useWAWebOrderPaymentStatus").useOrderPaymentStatus(
          x.id,
          w == null ? void 0 : w.referenceId,
          o("WAWebOrderStatus").isSimplifiedOrder(w),
        ),
        F =
          (t = o("useWAWebMediaDataValues").useOptionalMediaDataValues(D, [
            o("WAWebMediaDataGetters").getFilehash,
          ])) != null
            ? t
            : [null],
        O = F[0],
        B = r("useWAWebIsBlobInMemoryCache")(O);
      if (C !== o("WAWebMsgType").MSG_TYPE.INTERACTIVE) return null;
      var W = o("WAWebInAppSignupPrompt").getInAppSignupPromptInfoFor({
          interactivePayload: S,
          interactiveType: v,
          nativeFlowName: b,
          type: C,
        }),
        q,
        U = null,
        V,
        H = !1,
        G = !1,
        z = !1;
      (o("WAWebOrderStatusButton").getOrderStatusButtonFor({
        interactivePayload: S,
        type: C,
      }) == null &&
        L != null &&
        L.mediaType &&
        (V = y({
          campaignId: I,
          displayType: a,
          hasLocalMediaBlob: B,
          headerRef: i,
          isBizBroadcastProChat: $,
          isLocal: k,
          isMsgVisible: l,
          mediaData: D,
          mediaType: L.mediaType,
          msgKey: d,
          trusted: M,
        })),
        b === r("WAWebInteractiveMessagesNativeFlowName").ORDER_DETAILS ||
        b === r("WAWebInteractiveMessagesNativeFlowName").PAYMENT_INFO ||
        b === r("WAWebInteractiveMessagesNativeFlowName").ORDER_STATUS ||
        b === r("WAWebInteractiveMessagesNativeFlowName").PAYMENT_STATUS ||
        b === r("WAWebInteractiveMessagesNativeFlowName").PAYMENT_METHOD
          ? ((q = c.jsx(r("WAWebInteractiveNativeFlowOrderHeader"), {
              msgKey: d,
              quotedMsg: p,
              displayType: a,
            })),
            (H =
              b === r("WAWebInteractiveMessagesNativeFlowName").ORDER_DETAILS &&
              o("WAWebOrderStatus").isPaymentRequest(x, w)),
            (U = g({
              info: w,
              interactivePayload: S,
              interactiveType: v,
              msgKey: d,
              nativeFlowName: b,
              type: C,
            })))
          : h({
                interactivePayload: S,
                interactiveType: v,
                nativeFlowButtons: R,
                nativeFlowName: b,
                type: C,
              })
            ? (q = c.jsx(r("WAWebPaymentReminderHeader.react"), { msgKey: d }))
            : b ===
                r("WAWebInteractiveMessagesNativeFlowName").BOOKING_CONFIRMATION
              ? (q = c.jsx(r("WAWebBookingConfirmationHeader.react"), {
                  msgKey: d,
                }))
              : b === r("WAWebInteractiveMessagesNativeFlowName").INAPP_SIGNUP
                ? (q = c.jsx(r("WAWebInAppSignupConfirmationHeader.react"), {
                    msgKey: d,
                  }))
                : b ===
                      r("WAWebInteractiveMessagesNativeFlowName").API_SIGNUP &&
                    W != null
                  ? ((q = c.jsx(r("WAWebInAppSignupPromptHeader.react"), {
                      info: W,
                      msgKey: d,
                    })),
                    (z = !0))
                  : b ===
                      r("WAWebInteractiveMessagesNativeFlowName")
                        .PAYMENT_REQUEST
                    ? o(
                        "WAWebBrPaymentRequest",
                      ).shouldShowPaymentRequestPayWithHeader(E) &&
                      ((q = c.jsx(r("WAWebPaymentRequestHeader.react"), {
                        msgKey: d,
                      })),
                      (G = !0))
                    : L &&
                      (L.title != null || L.subtitle != null) &&
                      (q = V
                        ? c.jsx(r("WAWebInteractiveTitleHeader"), { msgKey: d })
                        : c.jsx("div", {
                            className: "x1k70j0n",
                            children: c.jsx(r("WAWebInteractiveTitleHeader"), {
                              msgKey: d,
                            }),
                          })));
      var j = L == null ? void 0 : L.mediaType;
      if (
        (V != null &&
          b === r("WAWebInteractiveMessagesNativeFlowName").ORDER_DETAILS &&
          w != null &&
          (j ===
            o("WAWebInteractiveMessageHeaderMediaType")
              .InteractiveMessageHeaderMediaType.DOCUMENT ||
            (j ===
              o("WAWebInteractiveMessageHeaderMediaType")
                .InteractiveMessageHeaderMediaType.IMAGE &&
              o("WAWebOrderStatus").isSimplifiedOrder(w))) &&
          (V = null),
        q)
      ) {
        var K = r("WAWebGetInteractiveHeaderAction")({
          canCompose: N,
          interactivePayload: S,
          interactiveType: v,
          msgKey: d,
          nativeFlowName: b,
          orderInfo: w,
          type: C,
          uimContext: _,
        });
        if (K) {
          var Q = A == null,
            X = Q && o("WAWebOrderStatus").isSimplifiedOrder(w);
          q = c.jsx("div", {
            role: "button",
            onClick: X ? null : K.onClick,
            children: q,
          });
        }
      }
      if (q == null && V == null) return null;
      var Y;
      return (
        H
          ? (Y = m.paymentRequestHeaderSpacing)
          : G
            ? (Y = m.paymentRequestCtaHeaderSpacing)
            : z
              ? (Y = m.signupPromptHeaderSpacing)
              : (Y = m.headerSpacing),
        c.jsxs(
          "div",
          babelHelpers.extends({}, (s || (s = r("stylex"))).props(Y), {
            children: [
              q && V ? c.jsx("div", { className: "xzueoph", children: V }) : V,
              q,
              U,
            ],
          }),
        )
      );
    }
    f.displayName = f.name + " [from " + i.id + "]";
    function g(e) {
      var t = e.info,
        n = e.interactivePayload,
        a = e.interactiveType,
        i = e.msgKey,
        l = e.nativeFlowName,
        s = e.type;
      return l !== r("WAWebInteractiveMessagesNativeFlowName").PAYMENT_INFO ||
        t == null ||
        o("WAWebPaymentDetailsGating").isPaymentDetailsEnabledFor({
          interactivePayload: n,
          interactiveType: a,
          msgKey: i,
          nativeFlowName: l,
          type: s,
        })
        ? null
        : c.jsx(r("WAWebPaymentRequestBubbleNote.react"), {
            note: o("WAWebBrazilPaymentState").getPaymentNote(n),
          });
    }
    g.displayName = g.name + " [from " + i.id + "]";
    function h(e) {
      var t = e.interactivePayload,
        n = e.interactiveType,
        a = e.nativeFlowButtons,
        i = e.nativeFlowName,
        l = e.type;
      if (i !== r("WAWebInteractiveMessagesNativeFlowName").PAYMENT_REMINDER)
        return !1;
      var s = o("WAWebPaymentReminder").getSmartHydratedPaymentReminderInfoFor({
        interactivePayload: t,
        interactiveType: n,
        nativeFlowButtons: a,
        nativeFlowName: i,
        type: l,
      });
      return (s == null ? void 0 : s.url) == null
        ? !1
        : o("WAWebPaymentReminder").isPaymentReminderEnabled();
    }
    function y(e) {
      var t = e.campaignId,
        n = e.displayType,
        a = e.hasLocalMediaBlob,
        i = e.headerRef,
        l = e.isBizBroadcastProChat,
        s = e.isLocal,
        u = e.isMsgVisible,
        d = e.mediaData,
        m = e.mediaType,
        p = e.msgKey,
        _ = e.trusted;
      return l &&
        !a &&
        s &&
        t != null &&
        (m ===
          o("WAWebInteractiveMessageHeaderMediaType")
            .InteractiveMessageHeaderMediaType.IMAGE ||
          m ===
            o("WAWebInteractiveMessageHeaderMediaType")
              .InteractiveMessageHeaderMediaType.VIDEO)
        ? c.jsx("div", {
            "data-testid": "bb_pro_remote_media_frame",
            className: "x1bu39yj xnjobev x19iali1 x6ikm8r x10wlt62 xh8yej3",
            children: c.jsx(
              o("WAWebBizBroadcastProRemoteMediaHeaderLoadable")
                .WAWebBizBroadcastProRemoteMediaHeaderLoadable,
              { campaignId: t, mediaType: m, msgKey: p },
            ),
          })
        : m ===
            o("WAWebInteractiveMessageHeaderMediaType")
              .InteractiveMessageHeaderMediaType.IMAGE
          ? c.jsx(r("WAWebInteractiveImageHeader"), {
              msgKey: p,
              displayType: n != null ? n : void 0,
              isMsgVisible: u,
              pictureRef: i != null ? i : r("WAWebNoop"),
            })
          : m ===
              o("WAWebInteractiveMessageHeaderMediaType")
                .InteractiveMessageHeaderMediaType.DOCUMENT
            ? c.jsx(r("WAWebMediaDocumentPreview"), { msgKey: p })
            : m ===
                o("WAWebInteractiveMessageHeaderMediaType")
                  .InteractiveMessageHeaderMediaType.VIDEO
              ? d == null
                ? null
                : c.jsx(r("WAWebVideoPreview.react"), {
                    msgKey: p,
                    mediaData: d,
                    displayType: n != null ? n : void 0,
                  })
              : m ===
                  o("WAWebInteractiveMessageHeaderMediaType")
                    .InteractiveMessageHeaderMediaType.PRODUCT
                ? c.jsx(r("WAWebBizProduct"), {
                    displayAuthor: !1,
                    msgKey: p,
                    displayType: n != null ? n : void 0,
                    trusted: _,
                    isCarouselCard: !0,
                  })
                : (function () {
                    throw Error(
                      "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                        m,
                    );
                  })();
    }
    ((y.displayName = y.name + " [from " + i.id + "]"), (l.default = _));
  },
  98,
);
