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
    "WAWebContactsAndGroupsGroupInteractions",
    "WAWebContactsAndGroupsNameLetter",
    "WAWebContactsAndGroupsPresence",
    "WAWebContactsAndGroupsThisWeek",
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
        f = t.query,
        g = t.sort,
        h = C(f),
        y = e.filter(function (e) {
          return h(e) && v(e, a, u, m);
        });
      return g === "recent"
        ? _(y, l, u)
        : g === "nameAscending"
          ? y
          : g === "groupsInCommon"
            ? p(y, r, !1)
            : g === "groupsInCommonAscending"
              ? p(y, r, !0)
              : (function () {
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      g,
                  );
                })();
    }
    function m(e) {
      return e === "groupsInCommon" || e === "groupsInCommonAscending";
    }
    function p(e, t, n) {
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
    function _(e, t, n) {
      var r = y();
      return e
        .map(function (e) {
          return { contact: e, time: f(e, t, n, r) };
        })
        .sort(function (e, t) {
          return t.time - e.time;
        })
        .map(function (e) {
          var t = e.contact;
          return t;
        });
    }
    function f(e, t, n, r) {
      var a, i;
      return (
        r === void 0 && (r = o("WAWebUserUtils").isMeAccount),
        Math.max(
          (a = (i = F(e)) == null ? void 0 : i.t) != null ? a : 0,
          g(e, t, n, r),
        )
      );
    }
    function g(e, t, n, r) {
      if ((r === void 0 && (r = o("WAWebUserUtils").isMeAccount), t.size === 0))
        return 0;
      var a = h(e.id, r),
        i = a == null ? null : t.get(a);
      return i != null &&
        o("WAWebContactsAndGroupsThisWeek").happenedThisWeek(i, n)
        ? i
        : 0;
    }
    function h(e, t) {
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
    function y() {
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
    function C(e) {
      var t = e.trim();
      if (t === "") return o("WAWebBoolFunc").returnTrue;
      var n = o("WAWebL10NAccentFold").accentFold(t),
        r = o("WAWebPhoneNumberSearch").numberSearch(n);
      return function (e) {
        return e.searchMatchExact(n, r) != null;
      };
    }
    function b(e) {
      var t = e.trim().split(/\s+/).filter(Boolean);
      return t.length > 0
        ? o("WAWebFormatConfiguration").SearchName({ terms: t })
        : void 0;
    }
    function v(e, t, n, r) {
      return (function (t) {
        if (t === "all") return !0;
        if (t === "unsaved")
          return !o("WAWebFrontendContactGetters").getIsMyContact(e);
        if (t === "favorites") return A(e);
        if (t === "recent") return I(x(e), n);
        if (t === "online") return D(e, r);
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          "listId" in t
        ) {
          var a = t.listId;
          return T(e, a);
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            t,
        );
      })(t);
    }
    function S(e, t) {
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
    function R() {
      var e = new Map();
      return (
        o("WAWebChatCollection").ChatCollection.forEach(function (t) {
          var n = L(t);
          n != null && e.set(n.id.toString(), n);
        }),
        Array.from(e.values()).sort(
          o("WAWebContactComparator").ContactComparator,
        )
      );
    }
    function L(e) {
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
        !E(e, n)
        ? null
        : n;
    }
    function E(e, t) {
      return o("WAWebFrontendChatGetters").getShouldAppearInList(e) && k(t);
    }
    function k(e) {
      return (
        !r("isStringNullOrEmpty")(o("WAWebContactGetters").getNotifyName(e)) ||
        o("WAWebFrontendContactGetters").getFormattedNameAndType(e).type !==
          o("WAWebWamEnumOppositeVisibleIdentificationType")
            .OPPOSITE_VISIBLE_IDENTIFICATION_TYPE.PLACEHOLDER
      );
    }
    function I(e, t) {
      return (
        e != null &&
        o("WAWebContactsAndGroupsThisWeek").happenedThisWeek(e.t, t) &&
        o("WAWebFrontendChatGetters").getShouldAppearInList(e)
      );
    }
    function T(e, t) {
      var n,
        r = x(e);
      return (
        r != null &&
        ((n = o("WAWebChatGetters").getLabels(r)) == null
          ? void 0
          : n.includes(t)) === !0
      );
    }
    function D(e, t) {
      var n = o("WAWebContactsAndGroupsPresence").getContactPresenceKey(e);
      return n != null && t.has(n);
    }
    function x(e) {
      return o("WAWebChatCollection").ChatCollection.getLatestChatForWid(e.id);
    }
    function $(e) {
      return P(e.id, e.phoneNumber);
    }
    function P(e, t) {
      return M(e, t).length > 0;
    }
    function N(e) {
      return M(e.id, e.phoneNumber);
    }
    function M(e, t) {
      var n = w(e, t),
        r = n != null ? [e, n] : [e];
      return r.filter(function (e) {
        return (
          o("WAWebFavoriteCollection").FavoriteCollection.get(e.toString()) !=
          null
        );
      });
    }
    function w(e, t) {
      return t != null
        ? t
        : e.isLid()
          ? o("WAWebApiContact").getPhoneNumber(
              o("WAWebWidFactory").asUserLidOrThrow(e),
            )
          : null;
    }
    function A(e) {
      var t = x(e);
      return t == null ? $(e) : !t.isLocked && t.isFavorite;
    }
    function F(e) {
      var t = x(e);
      return t != null && o("WAWebFrontendChatGetters").getShouldAppearInList(t)
        ? t
        : null;
    }
    ((l.CHAT_LIST_VISIBILITY_EVENTS = e),
      (l.getContactRows = d),
      (l.isGroupsInCommonSort = m),
      (l.getContactRecentTime = f),
      (l.getContactGroupInteractionTime = g),
      (l.createContactSearch = C),
      (l.getSearchHighlightFormatters = b),
      (l.matchesContactFilter = v),
      (l.getAllContacts = S),
      (l.getUnsavedContacts = R),
      (l.getUnsavedChatContact = L),
      (l.canListUnsavedPerson = E),
      (l.hasChattedThisWeek = I),
      (l.getContactChat = x),
      (l.isChatlessFavorite = $),
      (l.isChatlessFavoriteFor = P),
      (l.getStoredChatlessFavoriteIds = N),
      (l.isFavoriteContact = A));
  },
  98,
);
