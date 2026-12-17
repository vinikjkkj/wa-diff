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
    var e,
      u = ["msgKey"],
      c = ["msgKey"],
      d = ["groupAgentProduct", "groupAgentProfileName", "groupAgentPushname"],
      m,
      p,
      _ = p || (p = o("react")),
      f = p,
      g = f.useCallback,
      h = f.useMemo,
      y = {
        paddingInlineStart14: { paddingInlineStart: "x1onr9mi", $$css: !0 },
      },
      C = 500,
      b = {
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
    function v(e) {
      var t,
        n,
        a = e.msgKey,
        i = babelHelpers.objectWithoutPropertiesLoose(e, u),
        l = i.associatedMessages,
        s = i.optionsToResults,
        c = o("useWAWebMsgValues").useMsgValues(
          a,
          r("WAWebCastToPollCreationMsg"),
          [
            (n = o("WAWebMsgGetters")).getPollInvalidated,
            n.getPollSelectableOptionsCount,
            n.getIsNewsletterMsg,
            n.getPollHideVoterNames,
            n.getPollOptions,
            n.getPollType,
            n.getIsSentByMe,
          ],
        ),
        d = c[0],
        m = c[1],
        p = c[2],
        f = c[3],
        g = c[4],
        y = c[5],
        C = c[6],
        b = o("useWAWebPollEndTime").useWAWebPollEndTime(a),
        v = b.isPollEnded,
        S = b.pollEndTime,
        L = o("WAWebFrontendMsgGetters").getMaybeChatByMsgKey(a, p),
        E = r("useWAWebIsChatAcp2Restricted")(L == null ? void 0 : L.id),
        k = v || E,
        I = r("useWAWebUIM")(),
        T = h(
          function () {
            return o("WAWebPollOptionsRenderUtils").getVotedForOptions(s);
          },
          [s],
        ),
        D =
          !p ||
          (L != null &&
            o(
              "WAWebNewsletterExtendedGatingUtils",
            ).isNewsletterPollsVotersEnabledForChat(L)),
        x = function (t) {
          o("WAWebPollOptionsRenderUtils").toggleOption({
            optionLocalId: t,
            votedForOptions: T,
            selectableOptionsCount: N,
            msgKey: a,
          });
        },
        P = function () {
          var e = $(a);
          e != null &&
            (o("WAWebDrawerManager").DrawerManager.closeDrawerRight(),
            self.setTimeout(function () {
              o("WAWebDrawerManager").DrawerManager.openDrawerRight(
                _.jsx(
                  r("WAWebPollsDetailsFlow"),
                  { msg: e, associatedMessages: l },
                  a.toString(),
                ),
                {
                  transition: "slide-left",
                  uim: I,
                  focusType: o("WAWebKeyboardTabUtils").FocusType.TABBABLE,
                  noFocus: !0,
                },
              );
            }, 150));
        },
        N =
          m == null || m === 0
            ? (t = g == null ? void 0 : g.length) != null
              ? t
              : 0
            : m;
      return _.jsx(
        R,
        babelHelpers.extends({}, i, {
          msgKey: a,
          onOptionToggle: k ? r("WAWebNoop") : x,
          onViewVotesAction: P,
          isPollInvalid: d,
          isPollEnded: v,
          pollEndTime: S,
          pollHideVoterNames: f === !0,
          pollSelectableOptionsCount:
            y !== o("WAWebPollCreationUtils").PollType.QUIZ || !C ? m : null,
          votedForOptions: T,
          showViewVotesButton: D,
          selectableOptionsCount: N,
          testid: "poll-bubble",
          readonly: k,
        }),
      );
    }
    v.displayName = v.name + " [from " + i.id + "]";
    function S(e) {
      var t,
        n = e.msgKey,
        a = babelHelpers.objectWithoutPropertiesLoose(e, c),
        i = o("useWAWebMsgValues").useMsgValues(
          n,
          o("WAWebMsgCasts").castToPollResultSnapshotMsg,
          [o("WAWebMsgGetters").getPollVotesSnapshot],
        ),
        l = i[0];
      return _.jsx(
        R,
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
    S.displayName = S.name + " [from " + i.id + "]";
    function R(e) {
      var t,
        n,
        a = e.associatedMessages,
        i = e.displayAuthor,
        l = e.displayType,
        u = e.isPollEnded,
        c = e.isPollInvalid,
        d = e.msgKey,
        p = e.onOptionToggle,
        f = e.onViewVotesAction,
        v = e.optionsToResults,
        S = e.pollEndTime,
        R = e.pollHideVoterNames,
        L = e.pollSelectableOptionsCount,
        E = e.quotedMsg,
        k = e.readonly,
        I = e.selectableOptionsCount,
        P = e.showViewVotesButton,
        N = e.testid,
        M = e.trusted,
        w = e.votedForOptions,
        A = o("useWAWebMsgValues").useMsgValues(d, [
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
        F = A[0],
        O = A[1],
        B = A[2],
        W = A[3],
        q = A[4],
        U = A[5],
        V = A[6],
        H = A[7],
        G = A[8],
        z = A[9],
        j = A[10],
        K = A[11],
        Q = A[12],
        X = D(z),
        Y = o("useWAWebOptionalBotProfileValues").useOptionalBotProfileValues(
          X,
          [
            o("WAWebBotProfileGetters").getProduct,
            o("WAWebBotProfileGetters").getName,
          ],
        ),
        J = Y[0],
        Z = Y[1],
        ee =
          (t = o("useWAWebContactValues").useOptionalContactValues(X, [
            o("WAWebContactGetters").getPushname,
          ])) != null
            ? t
            : [null],
        te = ee[0],
        ne =
          U === o("WAWebPollCreationUtils").PollType.QUIZ
            ? s._(/*BTDS*/ "")
            : s._(/*BTDS*/ ""),
        re = h(
          function () {
            return v.values().every(function (e) {
              return e.count === 0;
            });
          },
          [v],
        ),
        oe = (F != null ? F : "").slice(0, C),
        ae = h(
          function () {
            return o("WAWebPollsUseResults").getOptionWithCount(v);
          },
          [v],
        ),
        ie = h(
          function () {
            return {
              trusted: M,
              isPollEnded: u,
              isPollInvalid: c,
              onDetailImageClick: f,
              readonly: k,
              associatedMessages: a,
              correctOptionIndex: q,
            };
          },
          [M, u, c, f, k, a, q],
        ),
        le = g(
          function () {
            var e,
              t,
              n = $(d);
            n != null &&
              o("WAWebDrawerManager").DrawerManager.openDrawerRight(
                _.jsx(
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
                      isSentByMe: B,
                      selectableOptionsCount: I,
                      pollName: oe,
                      pollEndTime: S,
                      pollHideVoterNames: R,
                    },
                    ie,
                  ),
                ),
                { transition: "slide-left" },
              );
          },
          [B, d, oe, ie, S, R, I],
        );
      return _.jsx(r("WAWebMessageTextBubble.react"), {
        msgKey: d,
        displayType: l,
        displayAuthor: i,
        authorRole: "button",
        hideMeta: !0,
        ariaLabel: T({
          authorDisplayName: x({
            chat: o("WAWebFrontendMsgGetters").getMaybeChatByMsgKey(d, Q),
            groupAgentProduct: J,
            groupAgentProfileName: Z,
            groupAgentPushname: te,
            isPSA: j,
            notifyName: K,
            sender: z,
            senderObj: G,
          }),
          commaSeparatedOptionsAndResults: ae,
          isPollEnded: u,
          isSentByMe: B,
          pollEndTime: S,
          pollHideVoterNames: R,
          pollName: oe,
          t: O,
        }),
        useFixedWidth: H,
        testid: N,
        children: _.jsxs(r("WAWebMessageBubbleHiddenText.react"), {
          contactId: G.id,
          msgKey: d,
          children: [
            !V &&
              _.jsx(o("WAWebBizSuspiciousLabel.react").SuspiciousLabel, {
                msgKey: d,
                displayType: l,
              }),
            E,
            _.jsx(r("WAWebPollMessageHeader"), {
              isPollEnded: u,
              pollSelectableOptionsCount: L,
              pollEndTime: S,
              pollHideVoterNames: R,
              name: oe,
              msgKey: d,
              isSentByMe: B,
              trusted: M,
            }),
            _.jsxs(
              "div",
              babelHelpers.extends(
                {},
                (m || (m = r("stylex"))).props(
                  o("WDSPaddings.stylex").wdsPaddings.padding4,
                ),
                {
                  children: [
                    _.jsx(
                      r("WAWebPollsOptions"),
                      babelHelpers.extends(
                        {
                          msgKey: d,
                          options: v,
                          checkedOptionLocalIds: w,
                          onOptionToggle: p,
                          selectableOptionsCount: I,
                          onPhotoThumbClick: le,
                          view: "message",
                        },
                        ie,
                      ),
                    ),
                    c &&
                      _.jsxs(o("WAWebFlex.react").FlexRow, {
                        xstyle: [
                          b.invalidPollWarning,
                          B
                            ? b.invalidPollWarningBorderSender
                            : b.invalidPollWarningBorderReceiver,
                          o("WDSMargins.stylex").wdsMargins.marginBottom4,
                          o("WDSPaddings.stylex").wdsPaddings.paddingVer8,
                          y.paddingInlineStart14,
                          o("WDSPaddings.stylex").wdsPaddings.paddingEnd12,
                        ],
                        children: [
                          _.jsx(r("WDSIconIcWarning.react"), {
                            iconXstyle: b.warningIcon,
                          }),
                          _.jsx(
                            "span",
                            babelHelpers.extends(
                              {},
                              (m || (m = r("stylex"))).props(
                                b.spanText,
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
                    W != null &&
                      _.jsx(o("WAWebFlex.react").FlexRow, {
                        xstyle: [
                          o("WDSPaddings.stylex").wdsPaddings.paddingTop8,
                          o("WDSPaddings.stylex").wdsPaddings.paddingBottom12,
                        ],
                        children: _.jsx("span", {
                          className: "x1pg5gke x1d3mw78 xhslqc4",
                          "data-testid": "see-votes-in-channel",
                          children:
                            U === o("WAWebPollCreationUtils").PollType.QUIZ
                              ? s._(/*BTDS*/ "")
                              : s._(/*BTDS*/ ""),
                        }),
                      }),
                    _.jsx(o("WAWebFlex.react").FlexRow, {
                      justify: "end",
                      children: _.jsx(o("WAWebMessageMeta.react").Meta, {
                        msgKey: d,
                        associatedMessages: a,
                      }),
                    }),
                  ],
                },
              ),
            ),
            P &&
              _.jsx(o("WAWebMessageBubbleActions.react").BubbleActions, {
                theme: B
                  ? o("WAWebMessageBubbleActions.react").BubbleActionsTheme
                      .POLL_SENDER
                  : o("WAWebMessageBubbleActions.react").BubbleActionsTheme
                      .POLL_RECEIVER,
                items: [
                  {
                    label: ne,
                    title: ne,
                    onClick: f,
                    disabled: re,
                    testid: "poll-view-votes",
                  },
                ],
              }),
          ],
        }),
      });
    }
    R.displayName = R.name + " [from " + i.id + "]";
    var L = 1e3,
      E = 3600,
      k = 24 * E;
    function I(e, t) {
      if (t == null) return "";
      if (e) return s._(/*BTDS*/ "");
      var n = t - o("WAWebClock").Clock.getServerTimeMs(),
        r = Math.max(0, Math.ceil(n / L));
      if (r < E) return s._(/*BTDS*/ "");
      if (r < k) {
        var a = Math.floor(r / E);
        return s._(/*BTDS*/ "", [s._param("hours", a)]);
      }
      var i = Math.floor(r / k);
      return s._(/*BTDS*/ "", [s._plural(i), s._param("days", i)]);
    }
    function T(e) {
      var t = e.authorDisplayName,
        n = e.commaSeparatedOptionsAndResults,
        r = e.isPollEnded,
        a = e.isSentByMe,
        i = e.pollEndTime,
        l = e.pollHideVoterNames,
        u = e.pollName,
        c = e.t,
        d = l ? s._(/*BTDS*/ "") : "",
        m = I(r, i);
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
    T.displayName = T.name + " [from " + i.id + "]";
    function D(e) {
      return (e == null ? void 0 : e.isFbidBot()) === !0 ? e : null;
    }
    function x(e) {
      var t = e.groupAgentProduct,
        n = e.groupAgentProfileName,
        r = e.groupAgentPushname,
        a = babelHelpers.objectWithoutPropertiesLoose(e, d),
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
    function $(t) {
      var n,
        r =
          (n = o("WAWebMsgCollection").MsgCollection.get(t)) == null
            ? void 0
            : n.safe();
      return r == null
        ? (o("WALogger").WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[polls] poll action skipped, message left the collection",
              ])),
          ),
          null)
        : r.type === o("WAWebMsgType").MSG_TYPE.POLL_CREATION
          ? r
          : null;
    }
    ((l.PollCreationMessageComponent = v),
      (l.PollSnapshotMessageComponent = S));
  },
  226,
);
