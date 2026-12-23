__d(
  "WAWebMultiSelectChatListFilterUtils",
  [
    "WAWebBotUtils",
    "WAWebChatGetters",
    "WAWebChatGroupUtils",
    "WAWebContactCollection",
    "WAWebLimitSharingGatingUtils",
    "WAWebMultiSelectChatListTypes",
    "WAWebPersonRowPolicy",
    "WAWebUserUtils",
    "compactMap",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      return r("compactMap")(e, function (e) {
        return b(e, t) ||
          (e.accountLid != null && t.chatAccountLids.add(e.accountLid),
          t.excludeAcp2RestrictedChats === !0 &&
            o("WAWebLimitSharingGatingUtils").isChatAcp2Restricted(e))
          ? null
          : e;
      });
    }
    function s(e, t) {
      return r("compactMap")(e, function (e) {
        return v(e, t) ? null : e;
      });
    }
    function u(e, t) {
      return o("WAWebUserUtils").isMeAccount(e.id)
        ? -1
        : o("WAWebUserUtils").isMeAccount(t.id)
          ? 1
          : 0;
    }
    function c(e, t, n) {
      return !n || t == null || t.length === 0 ? e : d(e, t);
    }
    function d(e, t) {
      if (e.length <= 1 || t.length === 0) return [].concat(e);
      for (var n = new Map(), r = 0; r < t.length; r++) {
        var a = t[r].toString();
        n.has(a) || n.set(a, r);
      }
      var i = [],
        l = [],
        s = [],
        u = [];
      for (var c of e) {
        if (o("WAWebUserUtils").isMeAccount(c.id)) {
          i.push(c);
          continue;
        }
        if (c.pin && c.archive !== !0) {
          l.push(c);
          continue;
        }
        var d = m(c, n);
        d != null ? s.push({ chat: c, rank: d }) : u.push(c);
      }
      return s.length === 0
        ? [].concat(e)
        : (s.sort(function (e, t) {
            return e.rank - t.rank;
          }),
          [].concat(
            i,
            l,
            s.map(function (e) {
              var t = e.chat;
              return t;
            }),
            u,
          ));
    }
    function m(e, t) {
      if (e.archive === !0) return null;
      var n = t.get(e.id.toString());
      if (n != null) return n;
      var r = e.accountLid;
      return r != null ? t.get(r.toString()) : null;
    }
    function p(e, t) {
      var n = [].concat(e);
      t.contactFilter != null && (n = n.filter(t.contactFilter));
      var r = t.excludeChat;
      if (r != null) {
        var a = o("WAWebUserUtils").isMeAccount(r.id);
        n = n.filter(function (e) {
          return a
            ? !o("WAWebUserUtils").isMeAccount(e.id)
            : !r.id.equals(e.id);
        });
      }
      return n;
    }
    function _(e, t) {
      return t != null ? e.filter(t) : e;
    }
    function f(e, t) {
      return t == null || t(e);
    }
    function g(e, t, n) {
      if (!t(e)) return !1;
      if (n == null) return !0;
      var r = o("WAWebContactCollection").ContactCollection.get(
        o("WAWebPersonRowPolicy").toPersonLid(e),
      );
      return r == null || n(r);
    }
    function h(e, t, n, r) {
      (!t || n == null || n(e)) && r();
    }
    function y(e, t) {
      return (
        e.searchText !== t.searchText ||
        e.isRecipientAllowed !== t.isRecipientAllowed
      );
    }
    function C(e, t, n) {
      t != null &&
        e.getSelected().forEach(function (r) {
          t(r) || (e.setVal(r, !1), n == null || n(r, !1, !1));
        });
    }
    function b(e, t) {
      var n = t.additionalDestinations,
        r = t.chatFilter;
      return (
        o("WAWebChatGetters").getIsBroadcast(e) ||
        o("WAWebChatGroupUtils").isSuspendedGroup(e) ||
        (o("WAWebBotUtils").isMetaAiBot(e.id) &&
          !(
            n != null &&
            n.has(
              o("WAWebMultiSelectChatListTypes").AdditionalChatDestination
                .MetaAi,
            )
          )) ||
        (o("WAWebBotUtils").isHatchBot(e.id) &&
          !(
            n != null &&
            n.has(
              o("WAWebMultiSelectChatListTypes").AdditionalChatDestination
                .Hatch,
            )
          )) ||
        (r != null && !r(e))
      );
    }
    function v(e, t) {
      return (
        (t.hasMetaAiChat && o("WAWebBotUtils").isMetaAiBot(e.id)) ||
        (t.hasHatchChat && o("WAWebBotUtils").isHatchBot(e.id)) ||
        t.chatAccountLids.has(e.id) ||
        t.isContactOfInaccessibleChat(e) ||
        (t.contactFilter != null && !t.contactFilter(e))
      );
    }
    ((l.filterPickerChats = e),
      (l.filterPickerContacts = s),
      (l.sortMeFirst = u),
      (l.maybeOrderChatsByRankedIds = c),
      (l.orderChatsByRankedIds = d),
      (l.filterNonContactPushnames = p),
      (l.applyRecipientFilter = _),
      (l.isRecipientAllowedForModel = f),
      (l.isOrgMemberRecipientAllowed = g),
      (l.runIfSelectionAllowed = h),
      (l.hasFilterInputsChanged = y),
      (l.pruneDisallowedPickerSelections = C));
  },
  98,
);
