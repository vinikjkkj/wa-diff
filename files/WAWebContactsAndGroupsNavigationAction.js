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
    "WAWebDrawerManagerGlobalContext",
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
      p = m || (m = o("react")),
      _ = m.useEffect,
      f = !1,
      g = 0,
      h = null,
      y = null;
    function C() {
      return f;
    }
    function b() {
      ((f = !1),
        (g += 1),
        (h = null),
        (y = null),
        o("WAWebCmd").Cmd.off("open_chat", v),
        o("WAWebDrawerManager").DrawerManager.openDrawerFullscreen(
          p.jsx(L, {}, g),
          {
            allowRotateFocusEscape: !0,
            focusType: o("WAWebKeyboardTabUtils").FocusType.TABBABLE,
            focusOnUnMount: !0,
            onDrawerIdAssigned: function (t) {
              ((h = t),
                o("WAWebCmd").Cmd.off("open_chat", v),
                o("WAWebCmd").Cmd.on("open_chat", v));
            },
            transition: "pop-drawer-fast",
          },
        ));
    }
    function v(e) {
      var t,
        n = e.chat,
        r = h;
      if (r != null) {
        if (
          ((t = o("WAWebDrawerManagerGlobalContext").getGlobalDrawerManager(
            "fullscreen",
          )) == null
            ? void 0
            : t.isCurrentDrawer(r)) === !1
        ) {
          o("WAWebCmd").Cmd.off("open_chat", v);
          return;
        }
        ((f = !0), (y = n));
      }
    }
    function S(e) {
      ((f = !0), R() && D(e));
    }
    function R() {
      var e,
        t = h;
      return (
        t == null ||
        ((e = o("WAWebDrawerManagerGlobalContext").getGlobalDrawerManager(
          "fullscreen",
        )) == null
          ? void 0
          : e.isCurrentDrawer(t)) !== !1
      );
    }
    function L() {
      return (
        o("useWAWebListener").useListener(
          o("WAWebCmd").Cmd,
          "open_chat",
          function (e) {
            var t = e.chat;
            return E(t);
          },
        ),
        _(function () {
          return k();
        }, []),
        p.jsx(
          o("WAWebContactsAndGroupsLoadable").WAWebContactsAndGroupsLoadable,
          {},
        )
      );
    }
    L.displayName = L.name + " [from " + i.id + "]";
    function E(e) {
      if (y != null) {
        y = e;
        return;
      }
      S(e);
    }
    function k() {
      if ((o("WAWebCmd").Cmd.off("open_chat", v), y != null)) {
        var e = window.setTimeout(I, 0);
        return function () {
          return window.clearTimeout(e);
        };
      }
    }
    function I() {
      var e = y;
      ((y = null), e != null && D(e));
    }
    function T() {
      o("WAWebDrawerManager").DrawerManager.closeDrawerFullscreen();
    }
    function D(e) {
      ((f = !0),
        o("WAWebSideNavButtonsActivityModel").setLastActiveChat(null),
        T(),
        o("WAWebSideNavButtonsActivityModel").setLastActiveChat(
          e.id.toString(),
        ));
    }
    function x(e, t, n) {
      o("WAWebContactsAndGroupsPageEvents").contactsAndGroupsPageEvents.trigger(
        "open_group_chat",
        e,
        t,
        n,
      );
    }
    function $(e, t) {
      o("WAWebContactsAndGroupsPageEvents").contactsAndGroupsPageEvents.trigger(
        "open_group_info",
        e,
        t,
      );
    }
    function P(e, t) {
      o("WAWebContactsAndGroupsPageEvents").contactsAndGroupsPageEvents.trigger(
        "open_contact_chat",
        e,
        t,
      );
    }
    async function N(t) {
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
        n && (D(t), o("WAWebComposeBoxActions").ComposeBoxActions.focus(t)),
        n
      );
    }
    async function M(e) {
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
      if (!w(n, l)) {
        a == null || a(!1);
        return;
      }
      D(n);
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
    function w(e, t) {
      var n = o("WAWebContactsAndGroupsLogging").getPeopleVisitContext()
        .visitId;
      return (
        (n == null || n === t) &&
        o("WAWebChatCollection").ChatCollection.get(e.id) === e &&
        o("WAWebChatLockUtils").chatIsAccessible(e) &&
        !o("WAWebChatGetters").getIsReadOnly(e)
      );
    }
    async function A(e, t) {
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
          x(e, "activity_open_in_chat", {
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
      return (u && D(e), u);
    }
    async function F(e, t) {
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
        T());
    }
    ((l.isContactsAndGroupsLeavingForChat = C),
      (l.openContactsAndGroups = b),
      (l.closeContactsAndGroups = T),
      (l.closeContactsAndGroupsOnOpenedChat = D),
      (l.openGroupChatInContactsAndGroups = x),
      (l.openGroupInfoInContactsAndGroups = $),
      (l.openContactChatInContactsAndGroups = P),
      (l.openChatFromContactsAndGroups = N),
      (l.attachFilesFromContactsAndGroups = M),
      (l.openChatAtMsgFromContactsAndGroups = A),
      (l.closeAfterNewGroupFromContactsAndGroups = F));
  },
  98,
);
