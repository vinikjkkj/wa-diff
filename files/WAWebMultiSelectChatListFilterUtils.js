__d(
  "WAWebMultiSelectChatListFilterUtils",
  [
    "WAWebBotUtils",
    "WAWebChatGetters",
    "WAWebChatGroupUtils",
    "WAWebContactCollection",
    "WAWebLimitSharingGatingUtils",
    "WAWebPersonRowPolicy",
    "WAWebUserUtils",
    "compactMap",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      return r("compactMap")(e, function (e) {
        return h(e, t) ||
          (e.accountLid != null && t.chatAccountLids.add(e.accountLid),
          t.excludeAcp2RestrictedChats === !0 &&
            o("WAWebLimitSharingGatingUtils").isChatAcp2Restricted(e))
          ? null
          : e;
      });
    }
    function s(e, t) {
      return r("compactMap")(e, function (e) {
        return y(e, t) ? null : e;
      });
    }
    function u(e, t) {
      return o("WAWebUserUtils").isMeAccount(e.id)
        ? -1
        : o("WAWebUserUtils").isMeAccount(t.id)
          ? 1
          : 0;
    }
    function c(e, t) {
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
    function d(e, t) {
      return t != null ? e.filter(t) : e;
    }
    function m(e, t) {
      return t == null || t(e);
    }
    function p(e, t, n) {
      if (!t(e)) return !1;
      if (n == null) return !0;
      var r = o("WAWebContactCollection").ContactCollection.get(
        o("WAWebPersonRowPolicy").toPersonLid(e),
      );
      return r == null || n(r);
    }
    function _(e, t, n, r) {
      (!t || n == null || n(e)) && r();
    }
    function f(e, t) {
      return (
        e.searchText !== t.searchText ||
        e.isRecipientAllowed !== t.isRecipientAllowed
      );
    }
    function g(e, t, n) {
      t != null &&
        e.getSelected().forEach(function (r) {
          t(r) || (e.setVal(r, !1), n == null || n(r, !1, !1));
        });
    }
    function h(e, t) {
      return (
        o("WAWebChatGetters").getIsBroadcast(e) ||
        o("WAWebChatGroupUtils").isSuspendedGroup(e) ||
        (t.includeMetaAi !== !0 && o("WAWebBotUtils").isMetaAiBot(e.id)) ||
        (t.includeHatch !== !0 && o("WAWebBotUtils").isHatchBot(e.id)) ||
        (t.chatFilter != null && !t.chatFilter(e))
      );
    }
    function y(e, t) {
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
      (l.filterNonContactPushnames = c),
      (l.applyRecipientFilter = d),
      (l.isRecipientAllowedForModel = m),
      (l.isOrgMemberRecipientAllowed = p),
      (l.runIfSelectionAllowed = _),
      (l.hasFilterInputsChanged = f),
      (l.pruneDisallowedPickerSelections = g));
  },
  98,
);
