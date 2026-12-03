__d(
  "WAWebChatContextMenu",
  [
    "fbt",
    "WALogger",
    "WAWebChatAssignmentUtils",
    "WAWebChatCellDebugMenuItems.react",
    "WAWebChatContextMenuItemAddContact.react",
    "WAWebChatContextMenuItemArchive.react",
    "WAWebChatContextMenuItemBlock.react",
    "WAWebChatContextMenuItemDelete.react",
    "WAWebChatContextMenuItemEditLabel.react",
    "WAWebChatContextMenuItemEditList.react",
    "WAWebChatContextMenuItemLock.react",
    "WAWebChatContextMenuItemMarkUnread.react",
    "WAWebChatContextMenuItemMute.react",
    "WAWebChatContextMenuItemPin.react",
    "WAWebCmd",
    "WAWebDropdownItemSeparator.react",
    "WAWebGetMaybeChatById",
    "WAWebInboxFiltersGatingUtils",
    "WAWebL10NIsUsingSupportedBritishEnglishLocale",
    "WAWebWamEnumChatActionEntryPoint",
    "WAWebWamEnumFavoritesUpdateEntryPoint",
    "WDSIconIcCancel.react",
    "WDSIconIcDoNotDisturbOn.react",
    "WDSIconIcFavorite.react",
    "WDSIconIcUnfavourite.react",
    "WDSIconWdsIcTransferOwnership.react",
    "WDSMenuItem.react",
    "cr:23046",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u,
      c,
      d,
      m,
      p = m || (m = o("react"));
    function _(e) {
      var t;
      return p.jsx(
        r("WDSIconIcUnfavourite.react"),
        babelHelpers.extends({}, e, {
          testid: (t = e.testid) != null ? t : "remove_favorite_icon",
        }),
      );
    }
    _.displayName = _.name + " [from " + i.id + "]";
    function f(e, t) {
      return e != null && !e.isEmptyQuery()
        ? {
            chatActionEntryPoint: o("WAWebWamEnumChatActionEntryPoint")
              .CHAT_ACTION_ENTRY_POINT.SEARCH_LIST,
            chatListIndex: t,
          }
        : t == null
          ? null
          : {
              chatActionEntryPoint: o("WAWebWamEnumChatActionEntryPoint")
                .CHAT_ACTION_ENTRY_POINT.CONVERSATION_LIST,
              chatListIndex: t,
            };
    }
    function g(t) {
      var a = t.active,
        i = t.assignChat,
        l = t.cellRef,
        m = t.chatId,
        g = t.chatListIndex,
        h = t.groupMetadata,
        y = t.isCAG,
        C = t.isFavorite,
        b = t.kind,
        v = t.multiSelection,
        S = t.onStartMultiSelect,
        R = t.searchQuery,
        L = t.selectableState,
        E = f(R, g),
        k = [
          p.jsx(
            r("WAWebChatContextMenuItemAddContact.react"),
            { chatId: m },
            "AddContact",
          ),
          p.jsx(
            r("WAWebChatContextMenuItemArchive.react"),
            { chatId: m, loggingParams: E },
            "Archive",
          ),
          p.jsx(r("WAWebChatContextMenuItemLock.react"), { chatId: m }, "Lock"),
          p.jsx(r("WAWebChatContextMenuItemMute.react"), { chatId: m }, "Mute"),
          p.jsx(
            r("WAWebChatContextMenuItemPin.react"),
            { chatId: m, cellRef: l, loggingParams: E },
            "Pin",
          ),
        ];
      if (
        (o("WAWebChatAssignmentUtils").canAssignChats() &&
          k.push(
            p.jsx(r("WDSMenuItem.react"), {
              Icon: r("WDSIconWdsIcTransferOwnership.react"),
              title: s._(/*BTDS*/ ""),
              onPress: i,
              testid: "mi-assign-chat",
            }),
          ),
        k.push(
          p.jsx(r("WAWebChatContextMenuItemMarkUnread.react"), { chatId: m }),
        ),
        o("WAWebInboxFiltersGatingUtils").inboxFavoritesEnabled())
      ) {
        var I, T;
        (C
          ? ((T = o(
              "WAWebL10NIsUsingSupportedBritishEnglishLocale",
            ).isUsingSupportedBritishEnglishLocale()
              ? s._(/*BTDS*/ "")
              : s._(/*BTDS*/ "")),
            (I = _))
          : ((T = o(
              "WAWebL10NIsUsingSupportedBritishEnglishLocale",
            ).isUsingSupportedBritishEnglishLocale()
              ? s._(/*BTDS*/ "")
              : s._(/*BTDS*/ "")),
            (I = r("WDSIconIcFavorite.react"))),
          k.push(
            p.jsx(
              r("WDSMenuItem.react"),
              {
                Icon: I,
                title: T,
                onPress: function () {
                  var t = o("WAWebGetMaybeChatById").getMaybeChatById(m);
                  if (t == null) {
                    o("WALogger").WARN(
                      e ||
                        (e = babelHelpers.taggedTemplateLiteralLoose([
                          "[chat-context-menu] favorite skipped, chat left the collection",
                        ])),
                    );
                    return;
                  }
                  o("WAWebCmd").Cmd.favoriteChat(
                    t,
                    !t.isFavorite,
                    o("WAWebWamEnumFavoritesUpdateEntryPoint")
                      .FAVORITES_UPDATE_ENTRY_POINT.CHAT_HEADER_CONTEXT_MENU,
                  );
                },
                testid: "mi-favorite",
              },
              "favorite",
            ),
          ));
      }
      a &&
        (n("cr:23046") == null
          ? void 0
          : n("cr:23046").isWindowsHybridEnabled()) === !0 &&
        k.push(
          p.jsx(
            r("WDSMenuItem.react"),
            {
              title: s._(/*BTDS*/ ""),
              onPress: function () {
                var e = o("WAWebGetMaybeChatById").getMaybeChatById(m);
                if (e == null) {
                  o("WALogger").WARN(
                    u ||
                      (u = babelHelpers.taggedTemplateLiteralLoose([
                        "[chat-context-menu] close chat skipped, chat left the collection",
                      ])),
                  );
                  return;
                }
                o("WAWebCmd").Cmd.closeChat(e);
              },
              testid: "mi-close-chat",
              Icon: r("WDSIconIcCancel.react"),
            },
            "close-chat",
          ),
        );
      var D = function () {
        var e = o("WAWebGetMaybeChatById").getMaybeChatById(m);
        if (e == null) {
          o("WALogger").WARN(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "[chat-context-menu] label chat skipped, chat left the collection",
              ])),
          );
          return;
        }
        o("WAWebChatContextMenuItemEditLabel.react").handleLabelMenuItemClick({
          chat: e,
          multiSelection: v,
          onStartMultiSelect: S,
          searchQuery: R,
          selectableState: L,
        });
      };
      (k.push(
        p.jsx(r("WAWebChatContextMenuItemEditList.react"), {
          chatId: m,
          displayContext: "chat-list",
          onSMBLabelMenuItemClick: D,
        }),
      ),
        k.push(p.jsx(r("WAWebDropdownItemSeparator.react"), {})),
        m.isBot() ||
          k.push(
            p.jsx(r("WAWebChatContextMenuItemBlock.react"), { chatId: m }),
          ));
      var x = s._(/*BTDS*/ "");
      return (
        k.push(
          p.jsx(
            r("WDSMenuItem.react"),
            {
              Icon: r("WDSIconIcDoNotDisturbOn.react"),
              title: x,
              onPress: function () {
                var e = o("WAWebGetMaybeChatById").getMaybeChatById(m);
                if (e == null) {
                  o("WALogger").WARN(
                    d ||
                      (d = babelHelpers.taggedTemplateLiteralLoose([
                        "[chat-context-menu] clear chat skipped, chat left the collection",
                      ])),
                  );
                  return;
                }
                o("WAWebCmd").Cmd.clearChat(e, { loggingParams: E });
              },
              testid: "mi-clear",
              destructive: !0,
            },
            "clear",
          ),
        ),
        k.push(
          p.jsx(
            r("WAWebChatContextMenuItemDelete.react"),
            { chatId: m, loggingParams: E },
            "Delete",
          ),
        ),
        k.push.apply(
          k,
          o(
            "WAWebChatCellDebugMenuItems.react",
          ).getWAWebChatCellDebugMenuItemsFor({
            chatId: m,
            groupMetadata: h,
            isCAG: y,
            kind: b,
          }),
        ),
        k
      );
    }
    ((l.getChatListLoggingParams = f), (l.getChatContextMenuItems = g));
  },
  226,
);
