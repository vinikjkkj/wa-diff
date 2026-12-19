__d(
  "WAWebPollsDetailsDrawer",
  [
    "fbt",
    "WAWebCastToPollCreationMsg",
    "WAWebChatGetters",
    "WAWebDrawer.react",
    "WAWebDrawerBody.react",
    "WAWebDrawerHeader.react",
    "WAWebDrawerSection.react",
    "WAWebEmojiText.react",
    "WAWebFlatListController",
    "WAWebFormatConfigurationConversation",
    "WAWebFrontendMsgGetters",
    "WAWebMsgGetters",
    "WAWebMsgLinks",
    "WAWebPollCreationUtils",
    "WAWebPollMemberCount",
    "WAWebPollOptionsRenderUtils",
    "WAWebPollsOptionSection",
    "WAWebPollsUseResults",
    "WAWebPollsUseStickySortedResults",
    "WAWebPollsUseVoteCount",
    "WAWebSpoilerRevealLogger",
    "WAWebTextSizeUtils",
    "WDSBanner.react",
    "react",
    "stylex",
    "useWAWebIsMsgTrusted",
    "useWAWebMsgValues",
    "useWAWebNewsletterPollsResults",
    "useWAWebPollOptionDecorations",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e = ["ref"],
      u,
      c,
      d = c || (c = o("react")),
      m = c.useMemo,
      p = {
        pollName: {
          display: "x1lliihq",
          fontSize: "xlm9qay",
          lineHeight: "x19gsaw2",
          wordBreak: "x13faqbe",
          $$css: !0,
        },
      };
    function _(e) {
      var t = e.associatedMessages,
        n = e.msgKey,
        r = e.onClose,
        a = e.onOpenContactInfo,
        i = e.onOpenGroupAgentProfile,
        l = e.onViewAllVotes,
        s = e.ref,
        u = o("useWAWebNewsletterPollsResults").useNewsletterPollsResults(n);
      return d.jsx(g, {
        ref: s,
        mode: "newsletter",
        msgKey: n,
        associatedMessages: t,
        optionsToResults: u,
        onClose: r,
        onOpenContactInfo: a,
        onOpenGroupAgentProfile: i,
        onViewAllVotes: l,
      });
    }
    _.displayName = _.name + " [from " + i.id + "]";
    function f(e) {
      var t = e.associatedMessages,
        n = e.msgKey,
        r = e.onClose,
        a = e.onOpenContactInfo,
        i = e.onOpenGroupAgentProfile,
        l = e.onViewAllVotes,
        s = e.ref,
        u = o("WAWebPollsUseResults").useResults(n);
      return d.jsx(g, {
        mode: "e2ee",
        ref: s,
        msgKey: n,
        associatedMessages: t,
        optionsToResults: u,
        onClose: r,
        onOpenContactInfo: a,
        onOpenGroupAgentProfile: i,
        onViewAllVotes: l,
      });
    }
    f.displayName = f.name + " [from " + i.id + "]";
    function g(e) {
      var t,
        n,
        a = e.associatedMessages,
        i = e.mode,
        l = e.msgKey,
        c = e.onClose,
        _ = e.onOpenContactInfo,
        f = e.onOpenGroupAgentProfile,
        g = e.onViewAllVotes,
        h = e.optionsToResults,
        y = e.ref,
        C =
          o("WAWebTextSizeUtils").getWAWebTextSizeStyles()
            .pollDetailsQuestionTextSize,
        b = r("useWAWebPollOptionDecorations")(l, h, a),
        v = b.addOptionMsgs,
        S = b.optionsMsgsMap,
        R = o("WAWebPollsUseVoteCount").useVoteCount(l),
        L = o("useWAWebMsgValues").useMsgValues(
          l,
          r("WAWebCastToPollCreationMsg"),
          [
            (n = o("WAWebMsgGetters")).getPollName,
            n.getId,
            n.getPollInvalidated,
            n.getPollHideVoterNames,
            n.getSender,
            n.getPollType,
            n.getPollCorrectOptionIndex,
            n.getIsNewsletterMsg,
            n.getIsSentByMe,
            n.getIsSpoiler,
          ],
        ),
        E = L[0],
        k = L[1],
        I = L[2],
        T = L[3],
        D = L[4],
        x = L[5],
        $ = L[6],
        P = L[7],
        N = L[8],
        M = L[9],
        w = o("WAWebFrontendMsgGetters").getChatByMsgKey(l, P),
        A = o("WAWebPollsUseStickySortedResults").useStickySortedResults(h),
        F = r("useWAWebIsMsgTrusted")(l),
        O = o("WAWebSpoilerRevealLogger").getSpoilerRevealContextFromValues(
          l.remote,
          N,
        ),
        B = o("WAWebFormatConfigurationConversation").Conversation({
          links: E == null ? [] : o("WAWebMsgLinks").getLinksFromText(E, D),
          phoneNumbers: [],
          selectable: !0,
          trusted: F,
          fromMe: k.fromMe,
          messageHasSpoiler: M,
          spoilerRevealContext: O,
        }),
        W = m(function () {
          return new (r("WAWebFlatListController"))();
        }, []),
        q = (t = w.groupMetadata) == null ? void 0 : t.participants,
        U =
          o("WAWebChatGetters").getIsGroup(w) && q != null
            ? o("WAWebPollMemberCount").getPollMemberCount(q)
            : 0;
      return d.jsxs(
        r("WAWebDrawer.react"),
        {
          ref: y,
          theme: "striped",
          testid: "poll-details-drawer",
          tsNavigationData: {
            surface: "polls-details",
            viewName: "polls-details",
          },
          children: [
            d.jsx(o("WAWebDrawerHeader.react").DrawerHeader, {
              title:
                x === o("WAWebPollCreationUtils").PollType.QUIZ
                  ? s._(/*BTDS*/ "")
                  : s._(/*BTDS*/ ""),
              type: o("WAWebDrawerHeader.react").DRAWER_HEADER_TYPE.SMALL,
              onCancel: c,
              focusBackOrCancel: !0,
            }),
            d.jsxs(r("WAWebDrawerBody.react"), {
              flatListControllers: [W],
              children: [
                d.jsxs(r("WAWebDrawerSection.react"), {
                  theme: "no-padding",
                  children: [
                    I &&
                      d.jsx("div", {
                        className: "x1380le5 xefnzgg x1uvdrpn x14mko6t",
                        children: d.jsx(r("WDSBanner.react"), {
                          type: "warning",
                          body: s._(/*BTDS*/ ""),
                          testid: "invalid-poll-details-view-warning",
                        }),
                      }),
                    d.jsxs("div", {
                      className: "x1h678fw xv6tirj x1m4z3lf x1evaxtz",
                      children: [
                        d.jsx(o("WAWebEmojiText.react").EmojiText, {
                          text: E,
                          selectable: !0,
                          formatters: B,
                          className: (u || (u = r("stylex")))(p.pollName, C),
                        }),
                        U > 1 &&
                          d.jsx("span", {
                            className: "x1nxh6w3 x1fc57z9 x1rg5ohu x1380le5",
                            children: s._(/*BTDS*/ "", [
                              s._plural(U, "group_length"),
                              s._param("vote_count", R),
                            ]),
                          }),
                      ],
                    }),
                  ],
                }),
                A.map(function (e) {
                  var t = e[0],
                    n = e[1];
                  return d.jsx(
                    r("WAWebPollsOptionSection"),
                    {
                      associatedMsg: S.get(t),
                      addOptionMsg: v.get(t),
                      mode: i,
                      option: t,
                      result: n,
                      isPollFromMe: k.fromMe,
                      messageHasSpoiler: M,
                      spoilerRevealContext: O,
                      links: F
                        ? o("WAWebMsgLinks").getLinksFromText(t.name, D)
                        : null,
                      trusted: F,
                      onViewAllVotes: function () {
                        g(t.localId);
                      },
                      onOpenContactInfo: _,
                      onOpenGroupAgentProfile: f,
                      flatListController: W,
                      testid: "poll-details-option-" + t.localId,
                      isCorrectOption: o(
                        "WAWebPollOptionsRenderUtils",
                      ).getIsCorrectOption($, t),
                      hideVoterNames: T === !0,
                    },
                    t.localId,
                  );
                }),
              ],
            }),
          ],
        },
        "poll-details-drawer",
      );
    }
    g.displayName = g.name + " [from " + i.id + "]";
    function h(t) {
      var n = t.ref,
        r = babelHelpers.objectWithoutPropertiesLoose(t, e);
      return r.msgKey.remote.isNewsletter()
        ? d.jsx(_, babelHelpers.extends({}, r, { ref: n }))
        : d.jsx(f, babelHelpers.extends({}, r, { ref: n }));
    }
    ((h.displayName = h.name + " [from " + i.id + "]"), (l.DetailsDrawer = h));
  },
  226,
);
