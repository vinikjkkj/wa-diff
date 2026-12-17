__d(
  "WAWebPollsMessageComponentView",
  [
    "fbt",
    "WALogger",
    "WAWebBizSuspiciousLabel.react",
    "WAWebBotProfileGetters",
    "WAWebCastToPollCreationMsg",
    "WAWebClock",
    "WAWebContactGetters",
    "WAWebDrawerManager",
    "WAWebFlex.react",
    "WAWebFrontendMsgGetters",
    "WAWebGroupAgentAuthorName",
    "WAWebKeyboardTabUtils",
    "WAWebMessageBubbleActions.react",
    "WAWebMessageBubbleHiddenText.react",
    "WAWebMessageMeta.react",
    "WAWebMessageTextBubble.react",
    "WAWebMsgCasts",
    "WAWebMsgCollection",
    "WAWebMsgGetters",
    "WAWebMsgModelUtils",
    "WAWebMsgType",
    "WAWebNewsletterExtendedGatingUtils",
    "WAWebNoop",
    "WAWebPollCreationUtils",
    "WAWebPollMessageHeader",
    "WAWebPollOptionsRenderUtils",
    "WAWebPollsDetailsFlow",
    "WAWebPollsExpandedPhotoDrawer",
    "WAWebPollsOptions",
    "WAWebPollsUseResults",
    "WDSIconIcWarning.react",
    "WDSMargins.stylex",
    "WDSPaddings.stylex",
    "cr:37290",
    "react",
    "stylex",
    "useWAWebContactValues",
    "useWAWebIsChatAcp2Restricted",
    "useWAWebMsgValues",
    "useWAWebOptionalBotProfileValues",
    "useWAWebPollEndTime",
    "useWAWebUIM",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e = ["msgKey"],
      u = ["msgKey"],
      c = ["groupAgentProduct", "groupAgentProfileName", "groupAgentPushname"],
      d,
      m,
      p,
      _,
      f = _ || (_ = o("react")),
      g = _,
      h = g.useCallback,
      y = g.useMemo,
      C = (d = n("cr:37290")) != null ? d : O,
      b = {
        paddingInlineStart14: { paddingInlineStart: "x1onr9mi", $$css: !0 },
      },
      v = 500,
      S = {
        invalidPollWarning: {
          alignItems: "x6s0dn4",
          borderStartStartRadius: "xbrszos",
          borderStartEndRadius: "xea3l6g",
          borderEndEndRadius: "x18isctg",
          borderEndStartRadius: "x2q3nzr",
          borderTopWidth: "x178xt8z",
          borderInlineEndWidth: "x1lun4ml",
          borderBottomWidth: "xso031l",
          borderInlineStartWidth: "xpilrb4",
          borderTopStyle: "x13fuv20",
          borderInlineEndStyle: "x18b5jzi",
          borderBottomStyle: "x1q0q8m5",
          borderInlineStartStyle: "x1t7ytsu",
          $$css: !0,
        },
        invalidPollWarningBorderReceiver: {
          borderTopColor: "xzd3fmn",
          borderInlineEndColor: "x47save",
          borderBottomColor: "x1ie97uy",
          borderInlineStartColor: "xhfwe17",
          $$css: !0,
        },
        invalidPollWarningBorderSender: {
          borderTopColor: "x89hfnh",
          borderInlineEndColor: "xfhc3ru",
          borderBottomColor: "x1vv3rcg",
          borderInlineStartColor: "x1yriv23",
          $$css: !0,
        },
        spanText: { fontSize: "x1pg5gke", lineHeight: "x1d3mw78", $$css: !0 },
        warningIcon: { color: "x1kt8ij1", $$css: !0 },
      };
    function R(t) {
      var n,
        a,
        i = t.msgKey,
        l = babelHelpers.objectWithoutPropertiesLoose(t, e),
        s = l.associatedMessages,
        u = l.optionsToResults,
        c = o("useWAWebMsgValues").useMsgValues(
          i,
          r("WAWebCastToPollCreationMsg"),
          [
            (a = o("WAWebMsgGetters")).getPollInvalidated,
            a.getPollSelectableOptionsCount,
            a.getIsNewsletterMsg,
            a.getPollHideVoterNames,
            a.getPollOptions,
            a.getPollType,
            a.getIsSentByMe,
          ],
        ),
        d = c[0],
        m = c[1],
        p = c[2],
        _ = c[3],
        g = c[4],
        h = c[5],
        C = c[6],
        b = o("useWAWebPollEndTime").useWAWebPollEndTime(i),
        v = b.isPollEnded,
        S = b.pollEndTime,
        R = o("WAWebFrontendMsgGetters").getMaybeChatByMsgKey(i, p),
        L = r("useWAWebIsChatAcp2Restricted")(R == null ? void 0 : R.id),
        k = v || L,
        I = r("useWAWebUIM")(),
        T = y(
          function () {
            return o("WAWebPollOptionsRenderUtils").getVotedForOptions(u);
          },
          [u],
        ),
        x =
          !p ||
          (R != null &&
            o(
              "WAWebNewsletterExtendedGatingUtils",
            ).isNewsletterPollsVotersEnabledForChat(R)),
        $ = function (t) {
          o("WAWebPollOptionsRenderUtils").toggleOption({
            optionLocalId: t,
            votedForOptions: T,
            selectableOptionsCount: N,
            msgKey: i,
          });
        },
        P = function () {
          D(i, s, I);
        },
        N =
          m == null || m === 0
            ? (n = g == null ? void 0 : g.length) != null
              ? n
              : 0
            : m;
      return f.jsx(
        E,
        babelHelpers.extends({}, l, {
          msgKey: i,
          onOptionToggle: k ? r("WAWebNoop") : $,
          onViewVotesAction: P,
          isPollInvalid: d,
          isPollEnded: v,
          pollEndTime: S,
          pollHideVoterNames: _ === !0,
          pollSelectableOptionsCount:
            h !== o("WAWebPollCreationUtils").PollType.QUIZ || !C ? m : null,
          votedForOptions: T,
          showViewVotesButton: x,
          selectableOptionsCount: N,
          testid: "poll-bubble",
          readonly: k,
        }),
      );
    }
    R.displayName = R.name + " [from " + i.id + "]";
    function L(e) {
      var t,
        n = e.msgKey,
        a = babelHelpers.objectWithoutPropertiesLoose(e, u),
        i = o("useWAWebMsgValues").useMsgValues(
          n,
          o("WAWebMsgCasts").castToPollResultSnapshotMsg,
          [o("WAWebMsgGetters").getPollVotesSnapshot],
        ),
        l = i[0];
      return f.jsx(
        E,
        babelHelpers.extends({}, a, {
          msgKey: n,
          onOptionToggle: r("WAWebNoop"),
          onViewVotesAction: r("WAWebNoop"),
          isPollInvalid: !1,
          isPollEnded: !1,
          pollEndTime: null,
          pollHideVoterNames: !1,
          pollSelectableOptionsCount: null,
          votedForOptions: new Set(),
          showViewVotesButton: !1,
          selectableOptionsCount:
            (t = l == null ? void 0 : l.pollVotes.length) != null ? t : 0,
          testid: "poll-snapshot-bubble",
          readonly: !0,
        }),
      );
    }
    L.displayName = L.name + " [from " + i.id + "]";
    function E(e) {
      var t,
        n,
        a = e.associatedMessages,
        i = e.displayAuthor,
        l = e.displayType,
        u = e.isPollEnded,
        c = e.isPollInvalid,
        d = e.msgKey,
        m = e.onOptionToggle,
        _ = e.onViewVotesAction,
        g = e.optionsToResults,
        R = e.pollEndTime,
        L = e.pollHideVoterNames,
        E = e.pollSelectableOptionsCount,
        T = e.quotedMsg,
        D = e.readonly,
        x = e.selectableOptionsCount,
        $ = e.showViewVotesButton,
        P = e.testid,
        N = e.trusted,
        O = e.votedForOptions,
        B = o("useWAWebMsgValues").useMsgValues(d, [
          (n = o("WAWebMsgGetters")).getPollName,
          n.getT,
          n.getIsSentByMe,
          n.getForwardedNewsletterMessageInfo,
          n.getPollCorrectOptionIndex,
          n.getPollType,
          n.getCtwaContext,
          n.getIsDynamicReplyButtonsMsg,
          o("WAWebFrontendMsgGetters").getSenderObj,
          n.getSender,
          n.getIsPSA,
          n.getNotifyName,
          n.getIsNewsletterMsg,
        ]),
        W = B[0],
        q = B[1],
        U = B[2],
        V = B[3],
        H = B[4],
        G = B[5],
        z = B[6],
        j = B[7],
        K = B[8],
        Q = B[9],
        X = B[10],
        Y = B[11],
        J = B[12],
        Z = w(Q),
        ee = o("useWAWebOptionalBotProfileValues").useOptionalBotProfileValues(
          Z,
          [
            o("WAWebBotProfileGetters").getProduct,
            o("WAWebBotProfileGetters").getName,
          ],
        ),
        te = ee[0],
        ne = ee[1],
        re =
          (t = o("useWAWebContactValues").useOptionalContactValues(Z, [
            o("WAWebContactGetters").getPushname,
          ])) != null
            ? t
            : [null],
        oe = re[0],
        ae = k(G),
        ie = y(
          function () {
            return I(g);
          },
          [g],
        ),
        le = C($, !1),
        se = (W != null ? W : "").slice(0, v),
        ue = y(
          function () {
            return o("WAWebPollsUseResults").getOptionWithCount(g);
          },
          [g],
        ),
        ce = y(
          function () {
            return {
              trusted: N,
              isPollEnded: u,
              isPollInvalid: c,
              onDetailImageClick: _,
              readonly: D,
              associatedMessages: a,
              correctOptionIndex: H,
            };
          },
          [N, u, c, _, D, a, H],
        ),
        de = h(
          function () {
            var e,
              t,
              n = F(d);
            n != null &&
              o("WAWebDrawerManager").DrawerManager.openDrawerRight(
                f.jsx(
                  r("WAWebPollsExpandedPhotoDrawer"),
                  babelHelpers.extends(
                    {
                      msgKey: d,
                      chatName:
                        (e =
                          (t = o("WAWebFrontendMsgGetters").getChat(
                            n.unsafe(),
                          )) == null
                            ? void 0
                            : t.name) != null
                          ? e
                          : "",
                      isSentByMe: U,
                      selectableOptionsCount: x,
                      pollName: se,
                      pollEndTime: R,
                      pollHideVoterNames: L,
                    },
                    ce,
                  ),
                ),
                { transition: "slide-left" },
              );
          },
          [U, d, se, ce, R, L, x],
        );
      return f.jsx(r("WAWebMessageTextBubble.react"), {
        msgKey: d,
        displayType: l,
        displayAuthor: i,
        authorRole: "button",
        hideMeta: !0,
        ariaLabel: M({
          authorDisplayName: A({
            chat: o("WAWebFrontendMsgGetters").getMaybeChatByMsgKey(d, J),
            groupAgentProduct: te,
            groupAgentProfileName: ne,
            groupAgentPushname: oe,
            isPSA: X,
            notifyName: Y,
            sender: Q,
            senderObj: K,
          }),
          commaSeparatedOptionsAndResults: ue,
          isPollEnded: u,
          isSentByMe: U,
          pollEndTime: R,
          pollHideVoterNames: L,
          pollName: se,
          t: q,
        }),
        useFixedWidth: j,
        testid: P,
        children: f.jsxs(r("WAWebMessageBubbleHiddenText.react"), {
          contactId: K.id,
          msgKey: d,
          children: [
            !z &&
              f.jsx(o("WAWebBizSuspiciousLabel.react").SuspiciousLabel, {
                msgKey: d,
                displayType: l,
              }),
            T,
            f.jsx(r("WAWebPollMessageHeader"), {
              isPollEnded: u,
              pollSelectableOptionsCount: E,
              pollEndTime: R,
              pollHideVoterNames: L,
              name: se,
              msgKey: d,
              isSentByMe: U,
              trusted: N,
            }),
            f.jsxs(
              "div",
              babelHelpers.extends(
                {},
                (p || (p = r("stylex"))).props(
                  o("WDSPaddings.stylex").wdsPaddings.padding4,
                ),
                {
                  children: [
                    f.jsx(
                      r("WAWebPollsOptions"),
                      babelHelpers.extends(
                        {
                          msgKey: d,
                          options: g,
                          checkedOptionLocalIds: O,
                          onOptionToggle: m,
                          selectableOptionsCount: x,
                          onPhotoThumbClick: de,
                          view: "message",
                        },
                        ce,
                      ),
                    ),
                    c &&
                      f.jsxs(o("WAWebFlex.react").FlexRow, {
                        xstyle: [
                          S.invalidPollWarning,
                          U
                            ? S.invalidPollWarningBorderSender
                            : S.invalidPollWarningBorderReceiver,
                          o("WDSMargins.stylex").wdsMargins.marginBottom4,
                          o("WDSPaddings.stylex").wdsPaddings.paddingVer8,
                          b.paddingInlineStart14,
                          o("WDSPaddings.stylex").wdsPaddings.paddingEnd12,
                        ],
                        children: [
                          f.jsx(r("WDSIconIcWarning.react"), {
                            iconXstyle: S.warningIcon,
                          }),
                          f.jsx(
                            "span",
                            babelHelpers.extends(
                              {},
                              (p || (p = r("stylex"))).props(
                                S.spanText,
                                o("WDSMargins.stylex").wdsMargins.marginStart8,
                              ),
                              {
                                "data-testid": "invalid-poll-bubble-warning",
                                children: s._(/*BTDS*/ ""),
                              },
                            ),
                          ),
                        ],
                      }),
                    V != null &&
                      f.jsx(o("WAWebFlex.react").FlexRow, {
                        xstyle: [
                          o("WDSPaddings.stylex").wdsPaddings.paddingTop8,
                          o("WDSPaddings.stylex").wdsPaddings.paddingBottom12,
                        ],
                        children: f.jsx("span", {
                          className: "x1pg5gke x1d3mw78 xhslqc4",
                          "data-testid": "see-votes-in-channel",
                          children:
                            G === o("WAWebPollCreationUtils").PollType.QUIZ
                              ? s._(/*BTDS*/ "")
                              : s._(/*BTDS*/ ""),
                        }),
                      }),
                    f.jsx(o("WAWebFlex.react").FlexRow, {
                      justify: "end",
                      children: f.jsx(o("WAWebMessageMeta.react").Meta, {
                        msgKey: d,
                        associatedMessages: a,
                      }),
                    }),
                  ],
                },
              ),
            ),
            le &&
              f.jsx(o("WAWebMessageBubbleActions.react").BubbleActions, {
                theme: U
                  ? o("WAWebMessageBubbleActions.react").BubbleActionsTheme
                      .POLL_SENDER
                  : o("WAWebMessageBubbleActions.react").BubbleActionsTheme
                      .POLL_RECEIVER,
                items: [
                  {
                    label: ae,
                    title: ae,
                    onClick: _,
                    disabled: ie,
                    testid: "poll-view-votes",
                  },
                ],
              }),
          ],
        }),
      });
    }
    E.displayName = E.name + " [from " + i.id + "]";
    function k(e) {
      return e === o("WAWebPollCreationUtils").PollType.QUIZ
        ? s._(/*BTDS*/ "")
        : s._(/*BTDS*/ "");
    }
    function I(e) {
      return e.values().every(function (e) {
        return e.count === 0;
      });
    }
    var T = 150;
    function D(e, t, n) {
      var a = F(e);
      a != null &&
        (o("WAWebDrawerManager").DrawerManager.closeDrawerRight(),
        self.setTimeout(function () {
          o("WAWebDrawerManager").DrawerManager.openDrawerRight(
            f.jsx(
              r("WAWebPollsDetailsFlow"),
              { msg: a, associatedMessages: t },
              e.toString(),
            ),
            {
              transition: "slide-left",
              uim: n,
              focusType: o("WAWebKeyboardTabUtils").FocusType.TABBABLE,
              noFocus: !0,
            },
          );
        }, T));
    }
    var x = 1e3,
      $ = 3600,
      P = 24 * $;
    function N(e, t) {
      if (t == null) return "";
      if (e) return s._(/*BTDS*/ "");
      var n = t - o("WAWebClock").Clock.getServerTimeMs(),
        r = Math.max(0, Math.ceil(n / x));
      if (r < $) return s._(/*BTDS*/ "");
      if (r < P) {
        var a = Math.floor(r / $);
        return s._(/*BTDS*/ "", [s._param("hours", a)]);
      }
      var i = Math.floor(r / P);
      return s._(/*BTDS*/ "", [s._plural(i), s._param("days", i)]);
    }
    function M(e) {
      var t = e.authorDisplayName,
        n = e.commaSeparatedOptionsAndResults,
        r = e.isPollEnded,
        a = e.isSentByMe,
        i = e.pollEndTime,
        l = e.pollHideVoterNames,
        u = e.pollName,
        c = e.t,
        d = l ? s._(/*BTDS*/ "") : "",
        m = N(r, i);
      return a
        ? s._(/*BTDS*/ "", [
            s._param("time", o("WAWebClock").Clock.timestampStr(c)),
            s._param("poll-name", u),
            s._param("hidden-voter-names", d),
            s._param("end-time", m),
            s._param("poll-results", n),
          ])
        : s._(/*BTDS*/ "", [
            s._param("poll-author-name-not-you", t),
            s._param("time", o("WAWebClock").Clock.timestampStr(c)),
            s._param("poll-name", u),
            s._param("hidden-voter-names", d),
            s._param("end-time", m),
            s._param("poll-results", n),
          ]);
    }
    M.displayName = M.name + " [from " + i.id + "]";
    function w(e) {
      return (e == null ? void 0 : e.isFbidBot()) === !0 ? e : null;
    }
    function A(e) {
      var t = e.groupAgentProduct,
        n = e.groupAgentProfileName,
        r = e.groupAgentPushname,
        a = babelHelpers.objectWithoutPropertiesLoose(e, c),
        i = a.chat,
        l = a.sender;
      return l == null ||
        !o("WAWebGroupAgentAuthorName").shouldUseGroupAgentAuthorNameFor({
          agentWid: l,
          chatId: i == null ? void 0 : i.id,
          product: t,
          profileName: n,
        })
        ? o("WAWebMsgModelUtils").getMsgDisplayNameFor(a)
        : o("WAWebGroupAgentAuthorName").getGroupAgentAuthorName({
            agentWid: l,
            product: t,
            profileName: n,
            pushname: r,
          });
    }
    function F(e) {
      var t,
        n =
          (t = o("WAWebMsgCollection").MsgCollection.get(e)) == null
            ? void 0
            : t.safe();
      return n == null
        ? (o("WALogger").WARN(
            m ||
              (m = babelHelpers.taggedTemplateLiteralLoose([
                "[polls] poll action skipped, message left the collection",
              ])),
          ),
          null)
        : n.type === o("WAWebMsgType").MSG_TYPE.POLL_CREATION
          ? n
          : null;
    }
    function O(e, t) {
      return e;
    }
    ((l.PollCreationMessageComponent = R),
      (l.PollSnapshotMessageComponent = L),
      (l.getViewVotesCaption = k),
      (l.isEmptyPollResults = I),
      (l.openPollDetailsDrawer = D));
  },
  226,
);
