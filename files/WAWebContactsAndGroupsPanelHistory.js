__d(
  "WAWebContactsAndGroupsPanelHistory",
  ["WAWebChatCollection", "WAWebContactCollection", "WAWebFrontendChatGetters"],
  function (t, n, r, o, a, i, l) {
    var e = ["detailsEntryPoint"],
      s = 0;
    function u(e) {
      return ((s += 1), { key: s, target: e });
    }
    function c(e) {
      var t = [];
      return (
        e.forEach(function (e) {
          var n = h(e),
            r = t.at(-1);
          n != null && (r == null || !m(r.target, n)) && t.push(u(g(n)));
        }),
        t
      );
    }
    function d(e) {
      for (var t = e.length; t > 0 && h(e[t - 1].target) == null; ) t -= 1;
      return e.slice(0, t);
    }
    function m(e, t) {
      return e.kind === "contact" && t.kind === "contact"
        ? e.contact.id.equals(t.contact.id) &&
            e.tab !== "chat" &&
            t.tab !== "chat"
        : e.kind === "contact" || t.kind === "contact"
          ? !1
          : e.kind === "group" && t.kind === "group"
            ? e.chat.id.equals(t.chat.id) &&
              (e.tab === "chat") == (t.tab === "chat")
            : e.kind === "groupChat" && t.kind === "groupChat"
              ? e.chat.id.equals(t.chat.id) &&
                e.position == null &&
                t.position == null
              : e.kind === t.kind && e.chat.id.equals(t.chat.id);
    }
    function p(e) {
      var t = e.shownTab,
        n = e.target;
      return t != null && n.kind === "group"
        ? babelHelpers.extends({}, n, { tab: t })
        : n;
    }
    function _(e) {
      return (
        e.kind === "groupChat" ||
        ((e.kind === "contact" || e.kind === "group") && e.tab === "chat")
      );
    }
    function f(e) {
      return h(e) == null;
    }
    function g(t) {
      if (t.kind === "group")
        return t.tab === "chat"
          ? {
              chat: t.chat,
              chatEntryPoint: "restored",
              kind: "group",
              tab: "chat",
            }
          : { chat: t.chat, kind: "group" };
      if (t.kind === "groupChat")
        return babelHelpers.extends({}, t, { chatEntryPoint: "restored" });
      var n = t.detailsEntryPoint,
        r = babelHelpers.objectWithoutPropertiesLoose(t, e);
      return babelHelpers.extends({}, r, { chatEntryPoint: "restored" });
    }
    function h(e) {
      if (e.kind === "contact") {
        var t = o("WAWebContactCollection").ContactCollection.get(e.contact.id);
        return t == null ? null : babelHelpers.extends({}, e, { contact: t });
      }
      var n = o("WAWebChatCollection").ChatCollection.get(e.chat.id);
      return n == null
        ? null
        : e.kind === "groupChat"
          ? { chat: n, kind: "groupChat" }
          : b(n) && !n.isLocked
            ? babelHelpers.extends({}, e, { chat: n })
            : null;
    }
    function y(e, t, n) {
      return n == null && C(e)
        ? { chat: e, chatEntryPoint: t, kind: "group", tab: "chat" }
        : { chat: e, chatEntryPoint: t, kind: "groupChat", position: n };
    }
    function C(e) {
      return (
        e.id.isGroup() &&
        !o("WAWebFrontendChatGetters").getIsCommunity(e) &&
        b(e) &&
        !e.isLocked
      );
    }
    function b(e) {
      var t;
      return (
        o("WAWebFrontendChatGetters").getIsCommunity(e) ||
        ((t = e.groupMetadata) == null
          ? void 0
          : t.participants.iAmMember()) === !0
      );
    }
    ((l.createPanelEntry = u),
      (l.restorePanelEntries = c),
      (l.dropGonePanelEntries = d),
      (l.isSamePanelTarget = m),
      (l.getShownPanelTarget = p),
      (l.isChatPanelTarget = _),
      (l.isPanelTargetGone = f),
      (l.getGroupChatPanelTarget = y));
  },
  98,
);
