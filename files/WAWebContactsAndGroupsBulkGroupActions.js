__d(
  "WAWebContactsAndGroupsBulkGroupActions",
  [
    "fbt",
    "MetaConfig",
    "Promise",
    "WAWebActionToast.react",
    "WAWebAddToFavoritesAction",
    "WAWebChatEphemerality",
    "WAWebChatGetters",
    "WAWebCmd",
    "WAWebContactsAndGroupsMixedSelectionActions",
    "WAWebContactsAndGroupsOneByOne",
    "WAWebDisappearingMessagesMuseAgentBlock",
    "WAWebFrontendChatGetters",
    "WAWebMuteGetters",
    "WAWebNoop",
    "WAWebRemoveFromFavoritesAction",
    "WAWebSetArchiveChatAction",
    "WAWebSetArchiveChatActionUtils",
    "WAWebToastManager",
    "WAWebUpdateUnreadChatAction",
    "WAWebWamEnumFavoritesUpdateEntryPoint",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u,
      c = u || (u = o("react"));
    function d(e) {
      return e.filter(function (e) {
        return !o("WAWebFrontendChatGetters").getIsCommunity(e);
      });
    }
    function m(e) {
      return (
        e.length === 0 ||
        e.some(function (e) {
          return !e.archive;
        })
      );
    }
    function p(e) {
      return (
        e.length === 0 ||
        e.some(function (e) {
          return !o("WAWebMuteGetters").getIsMuted(e.mute);
        })
      );
    }
    function _(e) {
      return (
        e.length === 0 ||
        e.some(function (e) {
          return !o("WAWebFrontendChatGetters").getIsFavorite(e);
        })
      );
    }
    function f(e) {
      return e.length === 0 || e.some(o("WAWebChatGetters").getHasUnread);
    }
    function g(e) {
      return (
        e.length > 0 &&
        e.every(function (e) {
          return (
            o("WAWebChatGetters").getIsReadOnly(e) &&
            !o("WAWebFrontendChatGetters").getIsCAG(e)
          );
        }) &&
        r("MetaConfig")._("578")
      );
    }
    function h(e) {
      return (
        e.length > 0 &&
        e.every(function (e) {
          var t;
          return (
            o("WAWebChatEphemerality").shouldShowEphemeralSetting(e) &&
            ((t = e.groupMetadata) == null
              ? void 0
              : t.canSetEphemeralSetting()) === !0 &&
            !o(
              "WAWebDisappearingMessagesMuseAgentBlock",
            ).isDisappearingMessagesBlockedByMuseAgent(e)
          );
        })
      );
    }
    function y(e, t) {
      return C(
        e.filter(function (e) {
          return (
            o("WAWebSetArchiveChatActionUtils").canArchiveChat(e) &&
            e.archive !== t
          );
        }),
        t,
        o("WAWebActionToast.react").genId(),
      );
    }
    function C(t, r, a) {
      if (t.length === 0)
        return (e || (e = n("Promise"))).resolve(
          o("WAWebContactsAndGroupsOneByOne").getBulkActionResult(0, null),
        );
      var i = null,
        l = (e || (e = n("Promise")))
          .all(
            t.map(function (e) {
              return o("WAWebSetArchiveChatAction")
                .setArchive(e, r, !1)
                .catch(function (e) {
                  i != null ||
                    (i = o("WAWebContactsAndGroupsOneByOne").getBulkErrorCode(
                      e,
                    ));
                });
            }),
          )
          .then(function () {
            return o("WAWebContactsAndGroupsOneByOne").getBulkActionResult(
              t.filter(function (e) {
                return e.archive !== r;
              }).length,
              i,
            );
          }),
        u = l.then(function (e) {
          var n = e.failedCount,
            i = t.filter(function (e) {
              return e.archive === r;
            });
          return new (o("WAWebActionToast.react").ActionType)(
            n === 0 ? L(r, t.length) : E(r, n),
            i.length > 0 &&
              i.every(function (e) {
                return o("WAWebSetArchiveChatActionUtils").canUndoArchiveAction(
                  e,
                  r,
                );
              })
              ? {
                  actionText: s._(/*BTDS*/ ""),
                  actionHandler: function () {
                    return C(
                      i.filter(
                        o("WAWebContactsAndGroupsMixedSelectionActions")
                          .canStillUndo,
                      ),
                      !r,
                      a,
                    );
                  },
                }
              : null,
          );
        });
      return (
        o("WAWebToastManager").ToastManager.open(
          c.jsx(o("WAWebActionToast.react").ActionToast, {
            id: a,
            initialAction: new (o("WAWebActionToast.react").ActionType)(
              R(r, t.length),
            ),
            pendingAction: u,
          }),
        ),
        l
      );
    }
    function b(e, t) {
      var n = e.filter(function (e) {
        return o("WAWebMuteGetters").getIsMuted(e.mute) !== t;
      });
      o("WAWebCmd").Cmd.muteChatMultiselect(n, t, r("WAWebNoop"));
    }
    function v(t, r) {
      var a = t
        .filter(function (e) {
          return o("WAWebFrontendChatGetters").getIsFavorite(e) !== r;
        })
        .map(function (e) {
          return e.id;
        });
      if (a.length === 0) return (e || (e = n("Promise"))).resolve();
      var i = o("WAWebWamEnumFavoritesUpdateEntryPoint")
        .FAVORITES_UPDATE_ENTRY_POINT.GROUP_INFO;
      return r
        ? o("WAWebAddToFavoritesAction").addToFavoritesAction(a, {
            entryPoint: i,
          })
        : o("WAWebRemoveFromFavoritesAction").removeFromFavoritesAction(a, {
            entryPoint: i,
          });
    }
    function S(t, a) {
      var i = t.filter(function (e) {
        return o("WAWebChatGetters").getHasUnread(e) === a;
      });
      a &&
        t
          .filter(function (e) {
            return !o("WAWebChatGetters").getHasUnread(e);
          })
          .forEach(function (e) {
            return e.unreadMentionMetadata.reset();
          });
      var l = (e || (e = n("Promise")))
        .allSettled(
          i.map(function (e) {
            return o("WAWebUpdateUnreadChatAction")
              .markUnread(e, { allowAction: !1, showToast: !1, unread: !a })
              .then(function () {
                a && e.unreadMentionMetadata.reset();
              });
          }),
        )
        .then(function (e) {
          var t = e.filter(function (e) {
            return e.status === "rejected";
          }).length;
          return new (o("WAWebActionToast.react").ActionType)(
            t === 0 ? I(a, i.length) : T(a, t),
          );
        });
      return (
        o("WAWebToastManager").ToastManager.open(
          c.jsx(o("WAWebActionToast.react").ActionToast, {
            initialAction: new (o("WAWebActionToast.react").ActionType)(
              k(a, i.length),
            ),
            pendingAction: l,
          }),
        ),
        l.then(r("WAWebNoop"))
      );
    }
    function R(e, t) {
      return e
        ? s._(/*BTDS*/ "", [s._plural(t, "count")])
        : s._(/*BTDS*/ "", [s._plural(t, "count")]);
    }
    function L(e, t) {
      return e
        ? s._(/*BTDS*/ "", [s._plural(t, "count")])
        : s._(/*BTDS*/ "", [s._plural(t, "count")]);
    }
    function E(e, t) {
      return e
        ? s._(/*BTDS*/ "", [s._plural(t, "count")])
        : s._(/*BTDS*/ "", [s._plural(t, "count")]);
    }
    function k(e, t) {
      return e
        ? s._(/*BTDS*/ "", [s._plural(t, "count")])
        : s._(/*BTDS*/ "", [s._plural(t, "count")]);
    }
    function I(e, t) {
      return e
        ? s._(/*BTDS*/ "", [s._plural(t, "count")])
        : s._(/*BTDS*/ "", [s._plural(t, "count")]);
    }
    function T(e, t) {
      return e
        ? s._(/*BTDS*/ "", [s._plural(t, "count")])
        : s._(/*BTDS*/ "", [s._plural(t, "count")]);
    }
    ((l.getBulkActionGroups = d),
      (l.shouldArchiveGroups = m),
      (l.shouldMuteGroups = p),
      (l.shouldFavoriteGroups = _),
      (l.shouldMarkGroupsRead = f),
      (l.canDeleteGroups = g),
      (l.canChangeGroupsDisappearingTimer = h),
      (l.archiveGroupsFromContactsAndGroups = y),
      (l.muteGroupsFromContactsAndGroups = b),
      (l.favoriteGroupsFromContactsAndGroups = v),
      (l.markGroupsReadFromContactsAndGroups = S));
  },
  226,
);
