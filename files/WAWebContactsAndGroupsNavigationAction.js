__d(
  "WAWebContactsAndGroupsNavigationAction",
  [
    "WALogger",
    "WAWebChatCollection",
    "WAWebChatEntryPoint",
    "WAWebChatGetters",
    "WAWebChatLockUtils",
    "WAWebChatMessageSearch",
    "WAWebCmd",
    "WAWebComposeBoxActions",
    "WAWebContactsAndGroupsInlineChat",
    "WAWebContactsAndGroupsLoadable",
    "WAWebContactsAndGroupsLogging",
    "WAWebContactsAndGroupsPageEvents",
    "WAWebDrawerManager",
    "WAWebKeyboardTabUtils",
    "WAWebSideNavButtonsActivityModel",
    "getErrorSafe",
    "react",
    "useWAWebListener",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m,
      p = m || (m = o("react"));
    function _() {
      o("WAWebDrawerManager").DrawerManager.openDrawerFullscreen(p.jsx(f, {}), {
        allowRotateFocusEscape: !0,
        focusType: o("WAWebKeyboardTabUtils").FocusType.TABBABLE,
        focusOnUnMount: !0,
        transition: "pop-drawer-fast",
      });
    }
    function f() {
      return (
        o("useWAWebListener").useListener(
          o("WAWebCmd").Cmd,
          "open_chat",
          function (e) {
            var t = e.chat;
            return h(t);
          },
        ),
        p.jsx(
          o("WAWebContactsAndGroupsLoadable").WAWebContactsAndGroupsLoadable,
          {},
        )
      );
    }
    f.displayName = f.name + " [from " + i.id + "]";
    function g() {
      o("WAWebDrawerManager").DrawerManager.closeDrawerFullscreen();
    }
    function h(e) {
      (o("WAWebSideNavButtonsActivityModel").setLastActiveChat(null),
        g(),
        o("WAWebSideNavButtonsActivityModel").setLastActiveChat(
          e.id.toString(),
        ));
    }
    function y(e, t, n) {
      o("WAWebContactsAndGroupsPageEvents").contactsAndGroupsPageEvents.trigger(
        "open_group_chat",
        e,
        t,
        n,
      );
    }
    function C(e, t) {
      o("WAWebContactsAndGroupsPageEvents").contactsAndGroupsPageEvents.trigger(
        "open_group_info",
        e,
        t,
      );
    }
    function b(e, t) {
      o("WAWebContactsAndGroupsPageEvents").contactsAndGroupsPageEvents.trigger(
        "open_contact_chat",
        e,
        t,
      );
    }
    async function v(t) {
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
        n && (h(t), o("WAWebComposeBoxActions").ComposeBoxActions.focus(t)),
        n
      );
    }
    async function S(e) {
      var t,
        n = e.chat,
        a = e.onComplete,
        i = o("WAWebContactsAndGroupsLogging").getPeopleVisitContext(),
        l = i.visitId,
        c = await o("WAWebCmd")
          .Cmd.openChatBottom({
            chat: n,
            chatEntryPoint: o("WAWebChatEntryPoint").ChatEntryPoint.ContactsTab,
            skipSurfaceInterceptor: !0,
          })
          .catch(function (e) {
            return (
              o("WALogger")
                .WARN(
                  s ||
                    (s = babelHelpers.taggedTemplateLiteralLoose([
                      "attachFilesFromContactsAndGroups: opening the chat failed",
                    ])),
                )
                .catching(r("getErrorSafe")(e)),
              !1
            );
          });
      if (!c) {
        (o("WALogger").WARN(
          u ||
            (u = babelHelpers.taggedTemplateLiteralLoose([
              "attachFilesFromContactsAndGroups: the chat didn't open, so the picked files weren't previewed",
            ])),
        ),
          a == null || a(!1));
        return;
      }
      if (!R(n, l)) {
        a == null || a(!1);
        return;
      }
      h(n);
      var d = (t = e.initCaption) == null ? void 0 : t.text;
      o("WAWebCmd").Cmd.trigger(
        "attach_media_drawer",
        babelHelpers.extends({}, e, {
          onComplete: function (t, r) {
            var e;
            (t &&
              (r == null ? void 0 : r.initCaptionUsed) === !0 &&
              ((e = n.getComposeContents()) == null ? void 0 : e.text) === d &&
              o("WAWebComposeBoxActions").ComposeBoxActions.setTextContent(
                n,
                "",
              ),
              a == null || a(t, r));
          },
        }),
      );
    }
    function R(e, t) {
      var n = o("WAWebContactsAndGroupsLogging").getPeopleVisitContext()
        .visitId;
      return (
        (n == null || n === t) &&
        o("WAWebChatCollection").ChatCollection.get(e.id) === e &&
        o("WAWebChatLockUtils").chatIsAccessible(e) &&
        !o("WAWebChatGetters").getIsReadOnly(e)
      );
    }
    async function L(e, t) {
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
          s = n.msg;
        return (
          y(e, "activity_open_in_chat", {
            collection: a,
            highlightMsg: i,
            key: l != null ? l : void 0,
            msg: s,
          }),
          !0
        );
      }
      var u = await o("WAWebCmd")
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
                c ||
                  (c = babelHelpers.taggedTemplateLiteralLoose([
                    "openChatAtMsgFromContactsAndGroups: opening the chat failed",
                  ])),
              )
              .catching(r("getErrorSafe")(e)),
            !1
          );
        });
      return (u && h(e), u);
    }
    async function E(e, t) {
      var n = await e.catch(function (e) {
        return (
          o("WALogger")
            .WARN(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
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
        g());
    }
    ((l.openContactsAndGroups = _),
      (l.closeContactsAndGroups = g),
      (l.closeContactsAndGroupsOnOpenedChat = h),
      (l.openGroupChatInContactsAndGroups = y),
      (l.openGroupInfoInContactsAndGroups = C),
      (l.openContactChatInContactsAndGroups = b),
      (l.openChatFromContactsAndGroups = v),
      (l.attachFilesFromContactsAndGroups = S),
      (l.openChatAtMsgFromContactsAndGroups = L),
      (l.closeAfterNewGroupFromContactsAndGroups = E));
  },
  98,
);
