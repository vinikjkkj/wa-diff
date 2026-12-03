__d(
  "WAWebInteractiveHeader",
  [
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
      u = s || (s = o("react")),
      c = {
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
      };
    function d(t) {
      var n,
        a,
        i = t.displayType,
        l = t.headerRef,
        s = t.isMsgVisible,
        d = t.minTextHeight,
        f = t.msgKey,
        g = t.quotedMsg,
        h = r("useWAWebUIM")(),
        y = o("useWAWebMsgValues").useMsgValues(
          f,
          o("WAWebMsgCasts").castToInteractiveMsg,
          [
            (a = o("WAWebMsgGetters")).getType,
            a.getNativeFlowName,
            a.getInteractiveType,
            a.getInteractivePayload,
            a.getNativeFlowButtons,
            a.getInteractiveHeader,
            a.getIsFromTemplate,
            a.getLocal,
            a.getPmCampaignId,
            a.getIsNewsletterMsg,
            o("WAWebFrontendMsgGetters").getMediaData,
          ],
        ),
        C = y[0],
        b = y[1],
        v = y[2],
        S = y[3],
        R = y[4],
        L = y[5],
        E = y[6],
        k = y[7],
        I = y[8],
        T = y[9],
        D = y[10],
        x = o("WAWebFrontendMsgGetters").getChatByMsgKey(f, T),
        $ = r("useWAWebIsBizBroadcastProChat")(x.id),
        P = r("useWAWebConversationPanelCanCompose")(x),
        N = P[0],
        M = r("useWAWebIsMsgTrusted")(f),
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
          (n = o("useWAWebMediaDataValues").useOptionalMediaDataValues(D, [
            o("WAWebMediaDataGetters").getFilehash,
          ])) != null
            ? n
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
        (V = _({
          campaignId: I,
          displayType: i,
          hasLocalMediaBlob: B,
          headerRef: l,
          isBizBroadcastProChat: $,
          isLocal: k,
          isMsgVisible: s,
          mediaData: D,
          mediaType: L.mediaType,
          msgKey: f,
          trusted: M,
        })),
        b === r("WAWebInteractiveMessagesNativeFlowName").ORDER_DETAILS ||
        b === r("WAWebInteractiveMessagesNativeFlowName").PAYMENT_INFO ||
        b === r("WAWebInteractiveMessagesNativeFlowName").ORDER_STATUS ||
        b === r("WAWebInteractiveMessagesNativeFlowName").PAYMENT_STATUS ||
        b === r("WAWebInteractiveMessagesNativeFlowName").PAYMENT_METHOD
          ? ((q = u.jsx(r("WAWebInteractiveNativeFlowOrderHeader"), {
              msgKey: f,
              quotedMsg: g,
              displayType: i,
            })),
            (H =
              b === r("WAWebInteractiveMessagesNativeFlowName").ORDER_DETAILS &&
              o("WAWebOrderStatus").isPaymentRequest(x, w)),
            (U = m({
              info: w,
              interactivePayload: S,
              interactiveType: v,
              msgKey: f,
              nativeFlowName: b,
              type: C,
            })))
          : p({
                interactivePayload: S,
                interactiveType: v,
                nativeFlowButtons: R,
                nativeFlowName: b,
                type: C,
              })
            ? (q = u.jsx(r("WAWebPaymentReminderHeader.react"), { msgKey: f }))
            : b ===
                r("WAWebInteractiveMessagesNativeFlowName").BOOKING_CONFIRMATION
              ? (q = u.jsx(r("WAWebBookingConfirmationHeader.react"), {
                  msgKey: f,
                }))
              : b === r("WAWebInteractiveMessagesNativeFlowName").INAPP_SIGNUP
                ? (q = u.jsx(r("WAWebInAppSignupConfirmationHeader.react"), {
                    msgKey: f,
                  }))
                : b ===
                      r("WAWebInteractiveMessagesNativeFlowName").API_SIGNUP &&
                    W != null
                  ? ((q = u.jsx(r("WAWebInAppSignupPromptHeader.react"), {
                      info: W,
                      msgKey: f,
                    })),
                    (z = !0))
                  : b ===
                      r("WAWebInteractiveMessagesNativeFlowName")
                        .PAYMENT_REQUEST
                    ? o(
                        "WAWebBrPaymentRequest",
                      ).shouldShowPaymentRequestPayWithHeader(E) &&
                      ((q = u.jsx(r("WAWebPaymentRequestHeader.react"), {
                        msgKey: f,
                      })),
                      (G = !0))
                    : L &&
                      (L.title != null || L.subtitle != null) &&
                      (q = V
                        ? u.jsx(r("WAWebInteractiveTitleHeader"), { msgKey: f })
                        : u.jsx("div", {
                            className: "x1k70j0n",
                            children: u.jsx(r("WAWebInteractiveTitleHeader"), {
                              msgKey: f,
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
          msgKey: f,
          nativeFlowName: b,
          orderInfo: w,
          type: C,
          uimContext: h,
        });
        if (K) {
          var Q = A == null,
            X = Q && o("WAWebOrderStatus").isSimplifiedOrder(w);
          q = u.jsx("div", {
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
          ? (Y = c.paymentRequestHeaderSpacing)
          : G
            ? (Y = c.paymentRequestCtaHeaderSpacing)
            : z
              ? (Y = c.signupPromptHeaderSpacing)
              : (Y = c.headerSpacing),
        u.jsxs(
          "div",
          babelHelpers.extends({}, (e || (e = r("stylex"))).props(Y), {
            children: [
              q && V ? u.jsx("div", { className: "xzueoph", children: V }) : V,
              q,
              U,
            ],
          }),
        )
      );
    }
    d.displayName = d.name + " [from " + i.id + "]";
    function m(e) {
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
        : u.jsx(r("WAWebPaymentRequestBubbleNote.react"), {
            note: o("WAWebBrazilPaymentState").getPaymentNote(n),
          });
    }
    m.displayName = m.name + " [from " + i.id + "]";
    function p(e) {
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
    function _(e) {
      var t = e.campaignId,
        n = e.displayType,
        a = e.hasLocalMediaBlob,
        i = e.headerRef,
        l = e.isBizBroadcastProChat,
        s = e.isLocal,
        c = e.isMsgVisible,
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
        ? u.jsx("div", {
            "data-testid": "bb_pro_remote_media_frame",
            className: "x1bu39yj xnjobev x19iali1 x6ikm8r x10wlt62 xh8yej3",
            children: u.jsx(
              o("WAWebBizBroadcastProRemoteMediaHeaderLoadable")
                .WAWebBizBroadcastProRemoteMediaHeaderLoadable,
              { campaignId: t, mediaType: m, msgKey: p },
            ),
          })
        : m ===
            o("WAWebInteractiveMessageHeaderMediaType")
              .InteractiveMessageHeaderMediaType.IMAGE
          ? u.jsx(r("WAWebInteractiveImageHeader"), {
              msgKey: p,
              displayType: n != null ? n : void 0,
              isMsgVisible: c,
              pictureRef: i != null ? i : r("WAWebNoop"),
            })
          : m ===
              o("WAWebInteractiveMessageHeaderMediaType")
                .InteractiveMessageHeaderMediaType.DOCUMENT
            ? u.jsx(r("WAWebMediaDocumentPreview"), { msgKey: p })
            : m ===
                o("WAWebInteractiveMessageHeaderMediaType")
                  .InteractiveMessageHeaderMediaType.VIDEO
              ? d == null
                ? null
                : u.jsx(r("WAWebVideoPreview.react"), {
                    msgKey: p,
                    mediaData: d,
                    displayType: n != null ? n : void 0,
                  })
              : m ===
                  o("WAWebInteractiveMessageHeaderMediaType")
                    .InteractiveMessageHeaderMediaType.PRODUCT
                ? u.jsx(r("WAWebBizProduct"), {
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
    ((_.displayName = _.name + " [from " + i.id + "]"), (l.default = d));
  },
  98,
);
