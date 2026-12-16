__d(
  "WAWebNewsletterContextMenu",
  [
    "fbt",
    "WALogger",
    "WAWebChatContextMenuItemArchive.react",
    "WAWebChatContextMenuItemMarkUnread.react",
    "WAWebChatContextMenuItemPin.react",
    "WAWebChatEntryPoint",
    "WAWebCmd",
    "WAWebFrontendChatGetters",
    "WAWebGetMaybeChatById",
    "WAWebMuteMenuItem.react",
    "WAWebNewsletterChatListUtils",
    "WAWebNewsletterExtendedGatingUtils",
    "WAWebNewsletterGatingUtils",
    "WAWebNewsletterMetadataGetters",
    "WAWebNewsletterMsgLinkUtils",
    "WAWebNewsletterSetChannelsFolderPlacementAction",
    "WAWebRunWithInternetCheck",
    "WAWebSetArchiveChatActionUtils",
    "WAWebStateUtils",
    "WAWebUnfollowNewsletterConfirmationModal.react",
    "WAWebWamEnumChannelEventSurface",
    "WAWebWamEnumTsSurface",
    "WDSDialogBridge",
    "WDSIconIcCode.react",
    "WDSIconIcDelete.react",
    "WDSIconIcInfo.react",
    "WDSIconIcLink.react",
    "WDSIconIcLogout.react",
    "WDSMenuItem.react",
    "react",
    "useWAWebChatValues",
    "useWAWebNewsletterInviteLink",
    "useWAWebNewsletterMetadataValues",
    "useWAWebNewsletterMuteState",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u,
      c,
      d,
      m,
      p = m || (m = o("react"));
    function _(e, t) {
      var n, a, i, l, s, u;
      t === void 0 && (t = !1);
      var c = o("WAWebStateUtils").unproxy(e),
        d =
          (n = (a = c.newsletterMetadata) == null ? void 0 : a.adminCount) !=
          null
            ? n
            : 0,
        m =
          (i =
            (l = c.newsletterMetadata) == null ? void 0 : l.iAmSubscriber()) !=
          null
            ? i
            : !1,
        _ = [p.jsx(y, { chatId: c.id }, "Info")];
      (f(c, t) &&
        _.push(
          p.jsx(
            r("WAWebChatContextMenuItemArchive.react"),
            { chatId: c.id },
            "Archive",
          ),
        ),
        E(c, t) && _.push(p.jsx(h, { chatId: c.id }, "ShowInAllChats")),
        _.push(p.jsx(g, { chatId: c.id }, "Pin")),
        (m ||
          d > 1 ||
          o(
            "WAWebNewsletterExtendedGatingUtils",
          ).isNewsletterAdminNotificationsEnabled(c.newsletterMetadata)) &&
          (_.push(p.jsx(C, { chatId: c.id }, "Mute")),
          _.push(p.jsx(b, { chatId: c.id }, "MarkAsRead"))),
        _.push(p.jsx(v, { chatId: c.id }, "CopyLink")),
        _.push(p.jsx(S, { chatId: c.id }, "EmbedChannel")));
      var k = p.jsx(
        r("WDSMenuItem.react"),
        { type: "separator" },
        "newsletter-context-menu-separator",
      );
      return (
        _.push(k),
        m && _.push(p.jsx(R, { chatId: c.id }, "Unfollow")),
        (s = (u = c.newsletterMetadata) == null ? void 0 : u.iAmOwner()) !=
          null &&
          s &&
          _.push(p.jsx(L, { chatId: c.id }, "Delete")),
        _[_.length - 1] === k && _.pop(),
        _
      );
    }
    function f(e, t) {
      return (
        !t &&
        o("WAWebNewsletterGatingUtils").isChannelsInChatListEnabled() &&
        o("WAWebNewsletterChatListUtils").isUnlockedSubscribedOrOwnedChannel(
          e,
        ) &&
        o("WAWebSetArchiveChatActionUtils").canArchiveChat(e)
      );
    }
    function g(e) {
      var t = e.chatId;
      return p.jsx(
        r("WAWebChatContextMenuItemPin.react"),
        { chatId: t },
        "pin",
      );
    }
    g.displayName = g.name + " [from " + i.id + "]";
    function h(t) {
      var n = t.chatId,
        a = o("WAWebGetMaybeChatById").getMaybeChatById(n),
        i = (a == null ? void 0 : a.newsletterShowInAll) !== !0,
        l = async function () {
          var t = o("WAWebGetMaybeChatById").getMaybeChatById(n);
          if (t == null) {
            o("WALogger").WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[newsletter-context-menu] action skipped, chat left the collection",
                ])),
            );
            return;
          }
          await o(
            "WAWebNewsletterSetChannelsFolderPlacementAction",
          ).toggleChannelsFolderPlacementAction([t], { shownInAll: i });
        };
      return p.jsx(r("WDSMenuItem.react"), {
        testid: "mi-show-in-all-chats",
        onPress: function () {
          return void l();
        },
        Icon: o(
          "WAWebNewsletterSetChannelsFolderPlacementAction",
        ).getShowInAllChatsIcon(i),
        title: o(
          "WAWebNewsletterSetChannelsFolderPlacementAction",
        ).getShowInAllChatsLabel(i),
      });
    }
    h.displayName = h.name + " [from " + i.id + "]";
    function y(e) {
      var t = e.chatId,
        n = async function () {
          var e = o("WAWebGetMaybeChatById").getMaybeChatById(t);
          if (e == null) {
            o("WALogger").WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[newsletter-context-menu] action skipped, chat left the collection",
                ])),
            );
            return;
          }
          (await o("WAWebCmd").Cmd.openChatBottom({
            chat: e,
            chatEntryPoint: o("WAWebChatEntryPoint").ChatEntryPoint
              .NewsletterChatlist,
          }),
            o("WAWebCmd").Cmd.chatInfoDrawer(e));
        },
        a = s._(/*BTDS*/ "");
      return p.jsx(
        r("WDSMenuItem.react"),
        {
          testid: "mi-info",
          onPress: function () {
            return void n();
          },
          Icon: r("WDSIconIcInfo.react"),
          title: a,
        },
        "Info",
      );
    }
    y.displayName = y.name + " [from " + i.id + "]";
    function C(e) {
      var t = e.chatId,
        n = o("useWAWebNewsletterMuteState").useNewsletterMuteState(t),
        a = n.isMuted,
        i = n.toggleMuteState,
        l = function () {
          var e = a ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
          o("WAWebRunWithInternetCheck").runWithInternetCheck(function () {
            return i();
          }, e);
        };
      return p.jsx(
        r("WAWebMuteMenuItem.react"),
        { onMute: l, isMuted: a, chatId: t },
        "mute",
      );
    }
    C.displayName = C.name + " [from " + i.id + "]";
    function b(e) {
      var t = e.chatId;
      return p.jsx(r("WAWebChatContextMenuItemMarkUnread.react"), {
        chatId: t,
      });
    }
    b.displayName = b.name + " [from " + i.id + "]";
    function v(e) {
      var t,
        n = e.chatId,
        a = o("useWAWebChatValues").useChatValues(n, [
          o("WAWebFrontendChatGetters").getNewsletterMetadata,
        ]),
        i = a[0],
        l =
          (t = o(
            "useWAWebNewsletterMetadataValues",
          ).useOptionalNewsletterMetadataValues(i == null ? void 0 : i.id, [
            o("WAWebNewsletterMetadataGetters").getInviteCode,
          ])) != null
            ? t
            : [null],
        u = l[0];
      if (u == null) return null;
      var c = function () {
          return o("useWAWebNewsletterInviteLink").copyInviteLink(
            o("useWAWebNewsletterInviteLink").getInviteLink(u),
          );
        },
        d = s._(/*BTDS*/ "");
      return p.jsx(
        r("WDSMenuItem.react"),
        {
          testid: "mi-copy-link",
          onPress: c,
          Icon: r("WDSIconIcLink.react"),
          title: d,
        },
        "HandleCopy",
      );
    }
    v.displayName = v.name + " [from " + i.id + "]";
    function S(e) {
      var t = e.chatId,
        n = o("useWAWebChatValues").useChatValues(t, [
          o("WAWebFrontendChatGetters").getNewsletterMetadata,
        ]),
        a = n[0];
      if (!o("WAWebNewsletterGatingUtils").canEmbedNewsletterChannel(a))
        return null;
      var i = function () {
          var e = o("WAWebGetMaybeChatById").getMaybeChatById(t);
          if (e == null) {
            o("WALogger").WARN(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "[newsletter-context-menu] action skipped, chat left the collection",
                ])),
            );
            return;
          }
          o("WAWebNewsletterMsgLinkUtils").handleNewsletterChannelEmbedClick(e);
        },
        l = s._(/*BTDS*/ "");
      return p.jsx(
        r("WDSMenuItem.react"),
        {
          testid: "mi-embed-channel",
          onPress: i,
          Icon: r("WDSIconIcCode.react"),
          title: l,
        },
        "EmbedChannel",
      );
    }
    S.displayName = S.name + " [from " + i.id + "]";
    function R(e) {
      var t = e.chatId,
        n = async function () {
          o("WDSDialogBridge").openWDSDialog(
            p.jsx(
              o("WAWebUnfollowNewsletterConfirmationModal.react")
                .UnfollowNewsletterConfirmationModal,
              {
                chatId: t,
                loggingOptions: {
                  eventSurface: o("WAWebWamEnumChannelEventSurface")
                    .CHANNEL_EVENT_SURFACE.CHANNEL_UPDATES_HOME,
                  discoverySurface: o("WAWebWamEnumTsSurface").TS_SURFACE
                    .CHANNEL_UPDATES_HOME,
                },
              },
            ),
          );
        },
        a = s._(/*BTDS*/ "");
      return p.jsx(
        r("WDSMenuItem.react"),
        {
          testid: "mi-unfollow-newsletter",
          onPress: function () {
            return void n();
          },
          Icon: r("WDSIconIcLogout.react"),
          title: a,
          destructive: !0,
        },
        "HandleUnfollow",
      );
    }
    R.displayName = R.name + " [from " + i.id + "]";
    function L(e) {
      var t = e.chatId,
        n = async function () {
          var e = o("WAWebGetMaybeChatById").getMaybeChatById(t);
          if (e == null) {
            o("WALogger").WARN(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "[newsletter-context-menu] action skipped, chat left the collection",
                ])),
            );
            return;
          }
          (await o("WAWebCmd").Cmd.openChatBottom({
            chat: e,
            chatEntryPoint: o("WAWebChatEntryPoint").ChatEntryPoint
              .NewsletterChatlist,
          }),
            o("WAWebCmd").Cmd.newsletterDeleteDrawer(e));
        },
        a = s._(/*BTDS*/ "");
      return p.jsx(
        r("WDSMenuItem.react"),
        {
          testid: "mi-delete-newsletter",
          onPress: function () {
            return void n();
          },
          Icon: r("WDSIconIcDelete.react"),
          title: a,
          destructive: !0,
        },
        "DeleteNewsletter",
      );
    }
    L.displayName = L.name + " [from " + i.id + "]";
    function E(e, t) {
      return (
        !t &&
        o(
          "WAWebNewsletterSetChannelsFolderPlacementAction",
        ).isChannelEligibleForFolderPlacement(e)
      );
    }
    l.getNewsletterContextMenuItems = _;
  },
  226,
);
