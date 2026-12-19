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
          var n = g(e),
            r = t.at(-1);
          n != null && (r == null || !m(r.target, n)) && t.push(u(f(n)));
        }),
        t
      );
    }
    function d(e) {
      for (var t = e.length; t > 0 && g(e[t - 1].target) == null; ) t -= 1;
      return e.slice(0, t);
    }
    function m(e, t) {
      return e.kind === "contact" && t.kind === "contact"
        ? e.contact.id.equals(t.contact.id) &&
            e.tab !== "chat" &&
            t.tab !== "chat"
        : e.kind === "contact" || t.kind === "contact"
          ? !1
          : e.kind === "groupChat" && t.kind === "groupChat"
            ? e.chat.id.equals(t.chat.id) &&
              e.position == null &&
              t.position == null
            : e.kind === t.kind && e.chat.id.equals(t.chat.id);
    }
    function p(e) {
      return (
        e.kind === "groupChat" || (e.kind === "contact" && e.tab === "chat")
      );
    }
    function _(e) {
      return g(e) == null;
    }
    function f(t) {
      if (t.kind === "group") return { chat: t.chat, kind: "group" };
      if (t.kind === "groupChat")
        return babelHelpers.extends({}, t, { chatEntryPoint: "restored" });
      var n = t.detailsEntryPoint,
        r = babelHelpers.objectWithoutPropertiesLoose(t, e);
      return babelHelpers.extends({}, r, { chatEntryPoint: "restored" });
    }
    function g(e) {
      if (e.kind === "contact") {
        var t = o("WAWebContactCollection").ContactCollection.get(e.contact.id);
        return t == null ? null : babelHelpers.extends({}, e, { contact: t });
      }
      var n = o("WAWebChatCollection").ChatCollection.get(e.chat.id);
      return n == null
        ? null
        : e.kind === "groupChat"
          ? { chat: n, kind: "groupChat" }
          : h(n)
            ? { chat: n, kind: "group" }
            : null;
    }
    function h(e) {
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
      (l.isChatPanelTarget = p),
      (l.isPanelTargetGone = _));
  },
  98,
);
