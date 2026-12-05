__d(
  "WAWebStatusCustomListUtils",
  ["WAWebProtobufsE2E.pb"],
  function (t, n, r, o, a, i, l) {
    var e = "close_friends",
      s = "Close friends",
      u = "\u2B50";
    function c(t) {
      var n,
        r = t.filter(function (e) {
          return e.isSelected;
        });
      return (n = r.find(function (t) {
        return t.listId === e;
      })) != null
        ? n
        : r[0];
    }
    function d(e) {
      var t;
      return ((t = e == null ? void 0 : e.members) != null ? t : []).filter(
        function (e) {
          return e.isUser();
        },
      );
    }
    function m(t) {
      var n = t.name;
      return t.listId === e && (n == null || n === "" || n === s);
    }
    function p(e) {
      var t = e.emoji,
        n = e.name;
      return {
        audienceType: o("WAWebProtobufsE2E.pb")
          .ContextInfo$StatusAudienceMetadata$AudienceType.CUSTOM_LIST,
        listName: n != null && n !== "" ? n : void 0,
        listEmoji: t != null && t !== "" ? t : void 0,
      };
    }
    function _(e) {
      return (e == null ? void 0 : e.audienceType) ===
        o("WAWebProtobufsE2E.pb")
          .ContextInfo$StatusAudienceMetadata$AudienceType.ORG
        ? null
        : e;
    }
    function f(t) {
      return t == null
        ? void 0
        : t.find(function (t) {
            return t.listId === e;
          });
    }
    function g(e) {
      return f(e) != null;
    }
    function h(t, n) {
      var r = f(t) != null ? t : [].concat(t, [y]);
      return r.map(function (t) {
        return t.listId === e
          ? babelHelpers.extends({}, t, {
              isSelected: !0,
              members: [].concat(
                n,
                t.members.filter(function (e) {
                  return !e.isUser();
                }),
              ),
            })
          : babelHelpers.extends({}, t, { isSelected: !1 });
      });
    }
    var y = { listId: e, name: s, emoji: u, isSelected: !0, members: [] };
    ((l.CLOSE_FRIENDS_LIST_ID = e),
      (l.CLOSE_FRIENDS_DEFAULT_NAME = s),
      (l.CLOSE_FRIENDS_DEFAULT_EMOJI = u),
      (l.getSelectedCustomList = c),
      (l.getCustomListUsers = d),
      (l.isCloseFriendsDefaultName = m),
      (l.toStatusAudienceMetadata = p),
      (l.getCustomListAudience = _),
      (l.getCloseFriendsList = f),
      (l.hasCloseFriendsList = g),
      (l.updateStatusCloseFriendsList = h));
  },
  98,
);
