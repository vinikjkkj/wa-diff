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
      var n = t.filter,
        r = t.groupInteractionTimes,
        o = r === void 0 ? s : r,
        a = t.now,
        i = t.onlinePresenceKeys,
        l = i === void 0 ? c : i,
        u = t.query,
        d = t.sort,
        p = h(u),
        _ = e.filter(function (e) {
          return p(e) && C(e, n, a, l);
        });
      return d === "recent"
        ? m(_, o, a)
        : d === "nameAscending"
          ? _
          : (function () {
              throw Error(
                "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                  d,
              );
            })();
    }
    function m(e, t, n) {
      var r = g();
      return e
        .map(function (e) {
          return { contact: e, time: p(e, t, n, r) };
        })
        .sort(function (e, t) {
          return t.time - e.time;
        })
        .map(function (e) {
          var t = e.contact;
          return t;
        });
    }
    function p(e, t, n, r) {
      var a, i;
      return (
        r === void 0 && (r = o("WAWebUserUtils").isMeAccount),
        Math.max(
          (a = (i = w(e)) == null ? void 0 : i.t) != null ? a : 0,
          _(e, t, n, r),
        )
      );
    }
    function _(e, t, n, r) {
      if ((r === void 0 && (r = o("WAWebUserUtils").isMeAccount), t.size === 0))
        return 0;
      var a = f(e.id, r),
        i = a == null ? null : t.get(a);
      return i != null &&
        o("WAWebContactsAndGroupsThisWeek").happenedThisWeek(i, n)
        ? i
        : 0;
    }
    function f(e, t) {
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
    function g() {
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
    function h(e) {
      var t = e.trim();
      if (t === "") return o("WAWebBoolFunc").returnTrue;
      var n = o("WAWebL10NAccentFold").accentFold(t),
        r = o("WAWebPhoneNumberSearch").numberSearch(n);
      return function (e) {
        return e.searchMatchExact(n, r) != null;
      };
    }
    function y(e) {
      var t = e.trim().split(/\s+/).filter(Boolean);
      return t.length > 0
        ? o("WAWebFormatConfiguration").SearchName({ terms: t })
        : void 0;
    }
    function C(e, t, n, r) {
      return (function (t) {
        if (t === "all") return !0;
        if (t === "unsaved")
          return !o("WAWebFrontendContactGetters").getIsMyContact(e);
        if (t === "favorites") return M(e);
        if (t === "recent") return E(T(e), n);
        if (t === "online") return I(e, r);
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          "listId" in t
        ) {
          var a = t.listId;
          return k(e, a);
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            t,
        );
      })(t);
    }
    function b(e, t) {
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
    function v() {
      var e = new Map();
      return (
        o("WAWebChatCollection").ChatCollection.forEach(function (t) {
          var n = S(t);
          n != null && e.set(n.id.toString(), n);
        }),
        Array.from(e.values()).sort(
          o("WAWebContactComparator").ContactComparator,
        )
      );
    }
    function S(e) {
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
        !R(e, n)
        ? null
        : n;
    }
    function R(e, t) {
      return o("WAWebFrontendChatGetters").getShouldAppearInList(e) && L(t);
    }
    function L(e) {
      return (
        !r("isStringNullOrEmpty")(o("WAWebContactGetters").getNotifyName(e)) ||
        o("WAWebFrontendContactGetters").getFormattedNameAndType(e).type !==
          o("WAWebWamEnumOppositeVisibleIdentificationType")
            .OPPOSITE_VISIBLE_IDENTIFICATION_TYPE.PLACEHOLDER
      );
    }
    function E(e, t) {
      return (
        e != null &&
        o("WAWebContactsAndGroupsThisWeek").happenedThisWeek(e.t, t) &&
        o("WAWebFrontendChatGetters").getShouldAppearInList(e)
      );
    }
    function k(e, t) {
      var n,
        r = T(e);
      return (
        r != null &&
        ((n = o("WAWebChatGetters").getLabels(r)) == null
          ? void 0
          : n.includes(t)) === !0
      );
    }
    function I(e, t) {
      var n = o("WAWebContactsAndGroupsPresence").getContactPresenceKey(e);
      return n != null && t.has(n);
    }
    function T(e) {
      return o("WAWebChatCollection").ChatCollection.getLatestChatForWid(e.id);
    }
    function D(e) {
      return x(e.id, e.phoneNumber);
    }
    function x(e, t) {
      return P(e, t).length > 0;
    }
    function $(e) {
      return P(e.id, e.phoneNumber);
    }
    function P(e, t) {
      var n = N(e, t),
        r = n != null ? [e, n] : [e];
      return r.filter(function (e) {
        return (
          o("WAWebFavoriteCollection").FavoriteCollection.get(e.toString()) !=
          null
        );
      });
    }
    function N(e, t) {
      return t != null
        ? t
        : e.isLid()
          ? o("WAWebApiContact").getPhoneNumber(
              o("WAWebWidFactory").asUserLidOrThrow(e),
            )
          : null;
    }
    function M(e) {
      var t = T(e);
      return t == null ? D(e) : !t.isLocked && t.isFavorite;
    }
    function w(e) {
      var t = T(e);
      return t != null && o("WAWebFrontendChatGetters").getShouldAppearInList(t)
        ? t
        : null;
    }
    ((l.CHAT_LIST_VISIBILITY_EVENTS = e),
      (l.getContactRows = d),
      (l.getContactRecentTime = p),
      (l.getContactGroupInteractionTime = _),
      (l.createContactSearch = h),
      (l.getSearchHighlightFormatters = y),
      (l.matchesContactFilter = C),
      (l.getAllContacts = b),
      (l.getUnsavedContacts = v),
      (l.getUnsavedChatContact = S),
      (l.canListUnsavedPerson = R),
      (l.hasChattedThisWeek = E),
      (l.getContactChat = T),
      (l.isChatlessFavorite = D),
      (l.isChatlessFavoriteFor = x),
      (l.getStoredChatlessFavoriteIds = $),
      (l.isFavoriteContact = M));
  },
  98,
);
