__d(
  "WAWebQuickReplyPickerPlugin",
  [
    "fbt",
    "WALogger",
    "WATypeUtils",
    "WAWebBizQuickRepliesDrawerLoadable",
    "WAWebBizSendOrderAction",
    "WAWebContactCollection",
    "WAWebDrawerManager",
    "WAWebFrontendContactGetters",
    "WAWebLexicalTypeAheadList.react",
    "WAWebPixWamLogger",
    "WAWebQuickRepliesPluginLogEvents",
    "WAWebQuickRepliesPluginResult.react",
    "WAWebQuickReplyBusinessProfileUtils",
    "WAWebQuickReplyCollection",
    "WAWebQuickReplyEnum",
    "WAWebQuickReplyGetters",
    "WAWebSendContactsAction",
    "WAWebSendLocationChatAction",
    "WAWebSendTextMsgChatAction",
    "WAWebUserPrefsCustomPaymentMethods",
    "WAWebUserPrefsMeUser",
    "WAWebUserUtils",
    "WAWebWamEnumPaymentActionTypes",
    "WDSButton.react",
    "WDSIconIcEdit.react",
    "react",
    "useWAWebLexicalTypeAhead",
    "useWAWebSourceSnapshot",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u,
      c,
      d = c || (c = o("react")),
      m = c,
      p = m.useEffect,
      _ = m.useMemo,
      f = m.useRef,
      g = 52,
      h = "/",
      y = 25,
      C = 30;
    function b(e) {
      var t = e.chat,
        n = e.composerAnchorRef,
        a = e.editor,
        i = e.menuOpenCount,
        l = e.onPickerClose,
        u = e.onQuickReplySelect,
        c = e.openedFromMenu,
        m = a,
        b = r("useWAWebSourceSnapshot")(
          o("WAWebQuickReplyCollection").QuickReplyCollection,
          ["add", "remove", "change:shortcut"],
          function (e) {
            return e.toArray();
          },
        ),
        S = r("WDSIconIcEdit.react"),
        I = o("useWAWebLexicalTypeAhead").useTypeAhead(m, h, {
          boundary: !0,
          maxQueryLength: y,
          omissionResetKey: i,
        }),
        T = I.leadOffset,
        D = I.omitQuery,
        x = I.query,
        $ = I.replaceQuery,
        P = f(),
        N = f(!1);
      p(function () {
        o(
          "WAWebQuickReplyCollection",
        ).QuickReplyCollection.addSmartDefaultsIfNeeded();
      }, []);
      var M = x != null && c === !0,
        w = f(x);
      p(
        function () {
          var e = w.current != null;
          ((w.current = x), e && x == null && (l == null || l()));
        },
        [x, l],
      );
      var A = function (t, n) {
          if (t.itemKey === "quick-replies-header")
            return d.jsxs(
              "div",
              {
                className:
                  "x889kno xf159sx x1a8lsjc xmzvs34 x6prxxf xhslqc4 x1yc453h x78zum5 x1qughib x6s0dn4",
                children: [
                  d.jsx("span", { children: s._(/*BTDS*/ "") }),
                  d.jsx(r("WDSButton.react"), {
                    variant: "borderless",
                    type: "default",
                    size: "small",
                    Icon: S,
                    onPress: function () {
                      o("WAWebDrawerManager").DrawerManager.openDrawerRight(
                        d.jsx(
                          o("WAWebBizQuickRepliesDrawerLoadable")
                            .WAWebBizQuickRepliesDrawerLoadable,
                          {
                            onBack: o("WAWebDrawerManager").closeDrawerRight,
                            isInitialStep: !1,
                          },
                        ),
                      );
                    },
                    "aria-label": s._(/*BTDS*/ ""),
                  }),
                ],
              },
              "quick-replies-header",
            );
          if (!t.quickReply) return d.jsx("div", {});
          var e = t.quickReply;
          return d.jsx(
            r("WAWebQuickRepliesPluginResult.react"),
            { quickReply: e, query: t.query, selected: n },
            e.id.toString(),
          );
        },
        F = function (n) {
          if (n.itemKey !== "quick-replies-header") {
            var e = n.quickReply;
            if (e) {
              switch (
                (u == null || u(),
                (P.current = e.message),
                o("WAWebQuickReplyGetters").getType(e))
              ) {
                case o("WAWebQuickReplyEnum").QuickReplyTypes
                  .PROFILE_SMART_DEFAULT:
                  (D(), E(t, e));
                  break;
                case o("WAWebQuickReplyEnum").QuickReplyTypes
                  .ADDRESS_SMART_DEFAULT:
                  (D(), L(t, e));
                  break;
                case o("WAWebQuickReplyEnum").QuickReplyTypes
                  .HOURS_SMART_DEFAULT:
                  (D(), R(t, e));
                  break;
                case o("WAWebQuickReplyEnum").QuickReplyTypes
                  .PIX_KEY_SMART_DEFAULT:
                  (D(), k(t, e, M));
                  break;
                default:
                  ($(e.message, { select: !0 }), e.useOnce());
              }
              (o("WAWebQuickReplyGetters").getType(e) ===
              o("WAWebQuickReplyEnum").QuickReplyTypes.PIX_KEY_SMART_DEFAULT
                ? o("WAWebQuickRepliesPluginLogEvents").logPixSmartSelectEvent(
                    M,
                  )
                : e.isSmartDefault()
                  ? o(
                      "WAWebQuickRepliesPluginLogEvents",
                    ).logSmartDefaultSelectEvent(M)
                  : o("WAWebQuickRepliesPluginLogEvents").logSelectEvent(M),
                (N.current = M));
            }
          }
        },
        O = function () {
          D();
        },
        B = _(
          function () {
            if (x == null) return null;
            var e = v(t, x, M, b);
            if (e.length === 0) return null;
            var n = {
                height: C,
                itemKey: "quick-replies-header",
                contentKey: "header",
                index: 0,
                quickReply: null,
                query: "",
                selectable: !1,
              },
              r = e.map(function (e, t) {
                return {
                  height: g,
                  itemKey: e.id,
                  contentKey: x,
                  index: t + 1,
                  quickReply: e,
                  query: x,
                  selectable: !0,
                };
              });
            return [n].concat(r);
          },
          [t, x, M, b],
        ),
        W = 600,
        q = (B != null ? B : []).map(function (e) {
          var t;
          return {
            renderFn: function (n) {
              return A(e, n);
            },
            onSelect: function () {
              return F(e);
            },
            width: W,
            height: (t = e.height) != null ? t : g,
            skipKeyboardNav: e.itemKey === "quick-replies-header",
          };
        }),
        U = q.findIndex(function (e) {
          return e.skipKeyboardNav === !1;
        });
      return d.jsx(r("WAWebLexicalTypeAheadList.react"), {
        leadOffset: T,
        items: q,
        onCancel: O,
        startingIndex: U,
        anchorElRef: M ? n : void 0,
      });
    }
    b.displayName = b.name + " [from " + i.id + "]";
    function v(e, t, n, r) {
      var a = o(
        "WAWebQuickReplyCollection",
      ).QuickReplyCollection.filterShortcuts(t, r);
      return (
        (a = S(e, a)),
        a.length &&
          o("WAWebQuickRepliesPluginLogEvents").logFilterEvent(a.length, n),
        a
      );
    }
    function S(e, t) {
      return t.filter(function (t) {
        return !t.hideForChat(e);
      });
    }
    function R(t, n) {
      (o("WALogger").LOG(
        e ||
          (e = babelHelpers.taggedTemplateLiteralLoose([
            "sendBusinessHours inside WAWebQuickReplyPickerPlugin",
          ])),
      ),
        o("WAWebSendTextMsgChatAction").sendTextMsgToChat(t, n.message),
        n.useOnce());
    }
    function L(e, t) {
      var n,
        a =
          (n = o("WAWebUserPrefsMeUser").getMaybeMePnUser()) != null
            ? n
            : o("WAWebUserUtils").getMeUserOrThrow(),
        i = o(
          "WAWebQuickReplyBusinessProfileUtils",
        ).getOwnQuickReplyBusinessProfile(),
        l = o("WAWebContactCollection").ContactCollection.get(a);
      if (i) {
        var s = i.address,
          c = i.latitude,
          d = i.longitude;
        if (o("WATypeUtils").isNumber(c) && o("WATypeUtils").isNumber(d) && l) {
          var m = o("WAWebFrontendContactGetters").getDisplayName(l);
          (i.address != null && i.address !== "" && (m += "\n" + i.address),
            r("WAWebSendLocationChatAction")({
              chat: e,
              lat: c,
              lng: d,
              loc: m,
              meUser: a,
            }),
            t.useOnce());
        } else
          s != null &&
            s !== "" &&
            (o("WALogger").LOG(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "sendBusinessAddress inside WAWebQuickReplyPickerPlugin",
                ])),
            ),
            o("WAWebSendTextMsgChatAction").sendTextMsgToChat(e, s),
            t.useOnce());
      }
    }
    function E(e, t) {
      var n,
        a =
          (n = o("WAWebUserPrefsMeUser").getMaybeMePnUser()) != null
            ? n
            : o("WAWebUserUtils").getMeUserOrThrow(),
        i = o("WAWebContactCollection").ContactCollection.get(a);
      i &&
        (r("WAWebSendContactsAction")({
          chat: e,
          contacts: [i],
          options: [{ includePhoneNumber: !0, includeUsername: !0 }],
        }),
        t.useOnce());
    }
    function k(e, t, n) {
      (o(
        "WAWebBizSendOrderAction",
      ).sendPixQuickReplyMessageAndDismissTryItPixKeyPromoBanner(e),
        t.useOnce(),
        o("WAWebPixWamLogger").logPixSenderEvent({
          actionTarget: void 0,
          chat: e,
          paymentActionType: o("WAWebWamEnumPaymentActionTypes")
            .PAYMENT_ACTION_TYPES.CLICK,
          pixData: o("WAWebUserPrefsCustomPaymentMethods").getPIX(),
          previousScreenName: n ? "chat_attachment" : "chat",
          referral: "quick_reply",
          screen: "quick_reply",
        }));
    }
    l.default = b;
  },
  226,
);
