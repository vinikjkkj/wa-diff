__d(
  "WAWebContactsAndGroupsNavigationAction",
  [
    "WALogger",
    "WAWebChatEntryPoint",
    "WAWebChatMessageSearch",
    "WAWebCmd",
    "WAWebComposeBoxActions",
    "WAWebContactsAndGroupsInlineChat",
    "WAWebContactsAndGroupsLoadable",
    "WAWebContactsAndGroupsPageEvents",
    "WAWebDrawerManager",
    "WAWebKeyboardTabUtils",
    "WAWebSideNavButtonsActivityModel",
    "getErrorSafe",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d = c || (c = o("react"));
    function m() {
      o("WAWebDrawerManager").DrawerManager.openDrawerFullscreen(
        d.jsx(
          o("WAWebContactsAndGroupsLoadable").WAWebContactsAndGroupsLoadable,
          {},
        ),
        {
          allowRotateFocusEscape: !0,
          focusType: o("WAWebKeyboardTabUtils").FocusType.TABBABLE,
          focusOnUnMount: !0,
          transition: "pop-drawer-fast",
        },
      );
    }
    function p() {
      o("WAWebDrawerManager").DrawerManager.closeDrawerFullscreen();
    }
    function _(e) {
      (o("WAWebSideNavButtonsActivityModel").setLastActiveChat(null),
        p(),
        o("WAWebSideNavButtonsActivityModel").setLastActiveChat(
          e.id.toString(),
        ));
    }
    function f(e, t, n) {
      o("WAWebContactsAndGroupsPageEvents").contactsAndGroupsPageEvents.trigger(
        "open_group_chat",
        e,
        t,
        n,
      );
    }
    function g(e, t) {
      o("WAWebContactsAndGroupsPageEvents").contactsAndGroupsPageEvents.trigger(
        "open_group_info",
        e,
        t,
      );
    }
    function h(e, t) {
      o("WAWebContactsAndGroupsPageEvents").contactsAndGroupsPageEvents.trigger(
        "open_contact_chat",
        e,
        t,
      );
    }
    async function y(t) {
      var n = await o("WAWebCmd")
        .Cmd.openChatFromUnread({
          chat: t,
          chatEntryPoint: o("WAWebChatEntryPoint").ChatEntryPoint.ContactsTab,
        })
        .catch(function (t) {
          return (
            o("WALogger")
              .WARN(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "openChatFromContactsAndGroups: opening the chat failed",
                  ])),
              )
              .catching(r("getErrorSafe")(t)),
            !1
          );
        });
      return (
        n && (_(t), o("WAWebComposeBoxActions").ComposeBoxActions.focus(t)),
        n
      );
    }
    async function C(e, t) {
      if (
        o("WAWebContactsAndGroupsInlineChat").opensChatsInContactsAndGroups()
      ) {
        var n = o("WAWebChatMessageSearch").getSearchContext({
            chat: e,
            msgKey: t,
          }),
          a = n.collection,
          i = n.highlightMsg,
          l = n.key,
          u = n.msg;
        return (
          f(e, "activity_open_in_chat", {
            collection: a,
            highlightMsg: i,
            key: l != null ? l : void 0,
            msg: u,
          }),
          !0
        );
      }
      var c = await o("WAWebCmd")
        .Cmd.openChatAt({
          chat: e,
          chatEntryPoint: o("WAWebChatEntryPoint").ChatEntryPoint.ContactsTab,
          msgContext: o("WAWebChatMessageSearch").getSearchContext({
            chat: e,
            msgKey: t,
          }),
        })
        .catch(function (e) {
          return (
            o("WALogger")
              .WARN(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "openChatAtMsgFromContactsAndGroups: opening the chat failed",
                  ])),
              )
              .catching(r("getErrorSafe")(e)),
            !1
          );
        });
      return (c && _(e), c);
    }
    async function b(e, t) {
      var n = await e.catch(function (e) {
        return (
          o("WALogger")
            .WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "closeAfterNewGroupFromContactsAndGroups: creating the group failed",
                ])),
            )
            .catching(r("getErrorSafe")(e)),
          null
        );
      });
      n != null &&
        (t(n),
        o("WAWebSideNavButtonsActivityModel").setLastActiveChat(n.toString()),
        p());
    }
    ((l.openContactsAndGroups = m),
      (l.closeContactsAndGroups = p),
      (l.closeContactsAndGroupsOnOpenedChat = _),
      (l.openGroupChatInContactsAndGroups = f),
      (l.openGroupInfoInContactsAndGroups = g),
      (l.openContactChatInContactsAndGroups = h),
      (l.openChatFromContactsAndGroups = y),
      (l.openChatAtMsgFromContactsAndGroups = C),
      (l.closeAfterNewGroupFromContactsAndGroups = b));
  },
  98,
);
