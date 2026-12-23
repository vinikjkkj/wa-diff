__d(
  "WAWebContactsAndGroupsContacts",
  [
    "WAWebApiContact",
    "WAWebBoolFunc",
    "WAWebChatCollection",
    "WAWebChatGetters",
    "WAWebContactCollection",
    "WAWebContactComparator",
    "WAWebContactGetters",
    "WAWebContactsAndGroupsCommonGroupCounts",
    "WAWebContactsAndGroupsContactDisplay",
    "WAWebContactsAndGroupsGroupInteractions",
    "WAWebContactsAndGroupsNameLetter",
    "WAWebContactsAndGroupsPresence",
    "WAWebContactsAndGroupsShownText",
    "WAWebContactsAndGroupsThisWeek",
    "WAWebContactsAndGroupsTypoSearch",
    "WAWebFavoriteCollection",
    "WAWebFormatConfiguration",
    "WAWebFrontendChatGetters",
    "WAWebFrontendContactGetters",
    "WAWebL10NAccentFold",
    "WAWebPhoneNumberSearch",
    "WAWebUserPrefsMeUser",
    "WAWebUserUtils",
    "WAWebWamEnumOppositeVisibleIdentificationType",
    "WAWebWidFactory",
    "isStringNullOrEmpty",
  ],
  function (t, n, r, o, a, i, l) {
    var e = [
        "change:isLocked",
        "change:msgsLength",
        "change:createdLocally",
        "change:chatViewMode",
      ],
      s = new Map(),
      u = new WeakMap(),
      c = new Set();
    function d(e, t) {
      var n = t.commonGroupCounts,
        r =
          n === void 0
            ? o("WAWebContactsAndGroupsCommonGroupCounts")
                .NO_COMMON_GROUP_COUNTS
            : n,
        a = t.filter,
        i = t.groupInteractionTimes,
        l = i === void 0 ? s : i,
        u = t.now,
        d = t.onlinePresenceKeys,
        m = d === void 0 ? c : d,
        p = t.query,
        _ = t.sort,
        f = o("WAWebContactsAndGroupsTypoSearch").filterWithTypoFallback(
          e,
          p,
          function (e) {
            return L(e, a, u, m);
          },
          S(p),
          o("WAWebContactsAndGroupsTypoSearch").matchesContactWithTypos,
        );
      return _ === "recent"
        ? h(f, l, u, !1)
        : _ === "recentAscending"
          ? h(f, l, u, !0)
          : _ === "nameAscending"
            ? f
            : _ === "nameDescending"
              ? f.reverse()
              : _ === "groupsInCommon"
                ? g(f, r, !1)
                : _ === "groupsInCommonAscending"
                  ? g(f, r, !0)
                  : _ === "phone"
                    ? o("WAWebContactsAndGroupsShownText").sortByShownText(
                        f,
                        o("WAWebContactsAndGroupsContactDisplay")
                          .getContactsAndGroupsPhoneOrUsername,
                        !1,
                      )
                    : _ === "phoneDescending"
                      ? o("WAWebContactsAndGroupsShownText").sortByShownText(
                          f,
                          o("WAWebContactsAndGroupsContactDisplay")
                            .getContactsAndGroupsPhoneOrUsername,
                          !0,
                        )
                      : (function () {
                          throw Error(
                            "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                              _,
                          );
                        })();
    }
    function m(e) {
      return e === "groupsInCommon" || e === "groupsInCommonAscending";
    }
    function p(e) {
      return e === "nameAscending" || e === "nameDescending";
    }
    function _(e) {
      return e === "recent" || e === "recentAscending";
    }
    function f(e, t) {
      return e === 0 || t === 0 ? +(e === 0) - +(t === 0) : e - t;
    }
    function g(e, t, n) {
      return e
        .map(function (e) {
          return {
            contact: e,
            count: o(
              "WAWebContactsAndGroupsCommonGroupCounts",
            ).getCommonGroupCount(t, e.id),
          };
        })
        .sort(function (e, t) {
          return n ? e.count - t.count : t.count - e.count;
        })
        .map(function (e) {
          var t = e.contact;
          return t;
        });
    }
    function h(e, t, n, r) {
      var o = v();
      return e
        .map(function (e) {
          return { contact: e, time: y(e, t, n, o) };
        })
        .sort(function (e, t) {
          return r ? f(e.time, t.time) : t.time - e.time;
        })
        .map(function (e) {
          var t = e.contact;
          return t;
        });
    }
    function y(e, t, n, r) {
      var a, i;
      return (
        r === void 0 && (r = o("WAWebUserUtils").isMeAccount),
        Math.max(
          (a = (i = q(e)) == null ? void 0 : i.t) != null ? a : 0,
          C(e, t, n, r),
        )
      );
    }
    function C(e, t, n, r) {
      if ((r === void 0 && (r = o("WAWebUserUtils").isMeAccount), t.size === 0))
        return 0;
      var a = b(e.id, r),
        i = a == null ? null : t.get(a);
      return i != null &&
        o("WAWebContactsAndGroupsThisWeek").happenedThisWeek(i, n)
        ? i
        : 0;
    }
    function b(e, t) {
      var n = u.get(e);
      return (
        n == null &&
          ((n = o("WAWebContactsAndGroupsGroupInteractions").isPersonAccount(
            e,
          )),
          u.set(e, n)),
        n && !t(e)
          ? o("WAWebContactsAndGroupsGroupInteractions").toPersonKey(e)
          : null
      );
    }
    function v() {
      var e = [
        o("WAWebUserPrefsMeUser").getMaybeMeLidUser(),
        o("WAWebUserPrefsMeUser").getMaybeMePnUser(),
      ].filter(Boolean);
      return function (t) {
        return e.some(function (e) {
          return t.isSameAccountAndAddressingMode(e);
        });
      };
    }
    function S(e) {
      var t = e.trim();
      if (t === "") return o("WAWebBoolFunc").returnTrue;
      var n = o("WAWebL10NAccentFold").accentFold(t),
        r = o("WAWebPhoneNumberSearch").numberSearch(n);
      return function (e) {
        return e.searchMatchExact(n, r) != null;
      };
    }
    function R(e) {
      var t = e.trim().split(/\s+/).filter(Boolean);
      return t.length > 0
        ? o("WAWebFormatConfiguration").SearchName({ terms: t })
        : void 0;
    }
    function L(e, t, n, r) {
      return (function (t) {
        if (t === "all") return !0;
        if (t === "saved")
          return o("WAWebFrontendContactGetters").getIsMyContact(e);
        if (t === "unsaved")
          return !o("WAWebFrontendContactGetters").getIsMyContact(e);
        if (t === "favorites") return W(e);
        if (t === "recent") return $(M(e), n);
        if (t === "online") return N(e, r);
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          "listId" in t
        ) {
          var a = t.listId;
          return P(e, a);
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            t,
        );
      })(t);
    }
    function E(e, t) {
      if (t.length === 0) return e;
      var n = new Set(e);
      return o("WAWebContactsAndGroupsNameLetter").sortContactsByLetter(
        [].concat(
          e,
          t.filter(function (e) {
            return !n.has(e);
          }),
        ),
      );
    }
    function k() {
      var e = new Map();
      return (
        o("WAWebChatCollection").ChatCollection.forEach(function (t) {
          var n = I(t);
          n != null && e.set(n.id.toString(), n);
        }),
        Array.from(e.values()).sort(
          o("WAWebContactComparator").ContactComparator,
        )
      );
    }
    function I(e) {
      if (!e.id.isRegularUser() || o("WAWebUserUtils").isMeAccount(e.id))
        return null;
      var t = e.accountLid,
        n =
          t == null
            ? null
            : o("WAWebContactCollection").ContactCollection.get(t);
      return n == null ||
        !n.isActive() ||
        o("WAWebFrontendContactGetters").getIsMyContact(n) ||
        !D(e, n)
        ? null
        : n;
    }
    function T(e) {
      var t = o("WAWebContactCollection").ContactCollection.get(e);
      if (t == null) return !1;
      if (o("WAWebFrontendContactGetters").getIsMyContact(t)) return !0;
      var n = M(t);
      return n != null && I(n) === t;
    }
    function D(e, t) {
      return o("WAWebFrontendChatGetters").getShouldAppearInList(e) && x(t);
    }
    function x(e) {
      return (
        !r("isStringNullOrEmpty")(o("WAWebContactGetters").getNotifyName(e)) ||
        o("WAWebFrontendContactGetters").getFormattedNameAndType(e).type !==
          o("WAWebWamEnumOppositeVisibleIdentificationType")
            .OPPOSITE_VISIBLE_IDENTIFICATION_TYPE.PLACEHOLDER
      );
    }
    function $(e, t) {
      return (
        e != null &&
        o("WAWebContactsAndGroupsThisWeek").happenedThisWeek(e.t, t) &&
        o("WAWebFrontendChatGetters").getShouldAppearInList(e)
      );
    }
    function P(e, t) {
      var n,
        r = M(e);
      return (
        r != null &&
        !r.isLocked &&
        ((n = o("WAWebChatGetters").getLabels(r)) == null
          ? void 0
          : n.includes(t)) === !0
      );
    }
    function N(e, t) {
      var n = o("WAWebContactsAndGroupsPresence").getContactPresenceKey(e);
      return n != null && t.has(n);
    }
    function M(e) {
      return o("WAWebChatCollection").ChatCollection.getLatestChatForWid(e.id);
    }
    function w(e) {
      return A(e.id, e.phoneNumber);
    }
    function A(e, t) {
      return O(e, t).length > 0;
    }
    function F(e) {
      return O(e.id, e.phoneNumber);
    }
    function O(e, t) {
      var n = B(e, t),
        r = n != null ? [e, n] : [e];
      return r.filter(function (e) {
        return (
          o("WAWebFavoriteCollection").FavoriteCollection.get(e.toString()) !=
          null
        );
      });
    }
    function B(e, t) {
      return t != null
        ? t
        : e.isLid()
          ? o("WAWebApiContact").getPhoneNumber(
              o("WAWebWidFactory").asUserLidOrThrow(e),
            )
          : null;
    }
    function W(e) {
      var t = M(e);
      return t == null ? w(e) : !t.isLocked && t.isFavorite;
    }
    function q(e) {
      var t = M(e);
      return t != null && o("WAWebFrontendChatGetters").getShouldAppearInList(t)
        ? t
        : null;
    }
    ((l.CHAT_LIST_VISIBILITY_EVENTS = e),
      (l.getContactRows = d),
      (l.isGroupsInCommonSort = m),
      (l.isNameSort = p),
      (l.isRecentSort = _),
      (l.compareOldestFirst = f),
      (l.getContactRecentTime = y),
      (l.getContactGroupInteractionTime = C),
      (l.createContactSearch = S),
      (l.getSearchHighlightFormatters = R),
      (l.matchesContactFilter = L),
      (l.getAllContacts = E),
      (l.getUnsavedContacts = k),
      (l.getUnsavedChatContact = I),
      (l.isContactListed = T),
      (l.canListUnsavedPerson = D),
      (l.hasChattedThisWeek = $),
      (l.getContactChat = M),
      (l.isChatlessFavorite = w),
      (l.isChatlessFavoriteFor = A),
      (l.getStoredChatlessFavoriteIds = F),
      (l.isFavoriteContact = W));
  },
  98,
);
