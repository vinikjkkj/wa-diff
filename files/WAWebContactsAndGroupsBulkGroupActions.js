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
    "WAWebContactsAndGroupsOneByOne",
    "WAWebDisappearingMessagesMuseAgentBlock",
    "WAWebFrontendChatGetters",
    "WAWebMuteGetters",
    "WAWebNoop",
    "WAWebRemoveFromFavoritesAction",
    "WAWebSetArchiveChatAction",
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
    function y(t, r) {
      var a = t.filter(function (e) {
          return e.archive !== r;
        }),
        i = null,
        l = (e || (e = n("Promise")))
          .all(
            a.map(function (e) {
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
              a.filter(function (e) {
                return e.archive !== r;
              }).length,
              i,
            );
          }),
        s = l.then(function (e) {
          var t = e.failedCount;
          return new (o("WAWebActionToast.react").ActionType)(
            t === 0 ? R(r, a.length) : L(r, t),
          );
        });
      return (
        o("WAWebToastManager").ToastManager.open(
          c.jsx(o("WAWebActionToast.react").ActionToast, {
            initialAction: new (o("WAWebActionToast.react").ActionType)(
              S(r, a.length),
            ),
            pendingAction: s,
          }),
        ),
        l
      );
    }
    function C(e, t) {
      var n = e.filter(function (e) {
        return o("WAWebMuteGetters").getIsMuted(e.mute) !== t;
      });
      o("WAWebCmd").Cmd.muteChatMultiselect(n, t, r("WAWebNoop"));
    }
    function b(t, r) {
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
    function v(t, a) {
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
            t === 0 ? k(a, i.length) : I(a, t),
          );
        });
      return (
        o("WAWebToastManager").ToastManager.open(
          c.jsx(o("WAWebActionToast.react").ActionToast, {
            initialAction: new (o("WAWebActionToast.react").ActionType)(
              E(a, i.length),
            ),
            pendingAction: l,
          }),
        ),
        l.then(r("WAWebNoop"))
      );
    }
    function S(e, t) {
      return e
        ? s._(/*BTDS*/ "", [s._plural(t, "count")])
        : s._(/*BTDS*/ "", [s._plural(t, "count")]);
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
    ((l.getBulkActionGroups = d),
      (l.shouldArchiveGroups = m),
      (l.shouldMuteGroups = p),
      (l.shouldFavoriteGroups = _),
      (l.shouldMarkGroupsRead = f),
      (l.canDeleteGroups = g),
      (l.canChangeGroupsDisappearingTimer = h),
      (l.archiveGroupsFromContactsAndGroups = y),
      (l.muteGroupsFromContactsAndGroups = C),
      (l.favoriteGroupsFromContactsAndGroups = b),
      (l.markGroupsReadFromContactsAndGroups = v));
  },
  226,
);
