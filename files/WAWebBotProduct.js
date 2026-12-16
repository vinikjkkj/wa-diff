__d(
  "WAWebBotProduct",
  ["$InternalEnum", "WAWebBotUtils", "WAWebGroupMuseDisplayGating"],
  function (t, n, r, o, a, i, l) {
    var e = n("$InternalEnum")({
        META_AI: "meta_ai",
        META_AI_THREAD: "meta_ai_thread",
        OPEN_META_AI_FOR_GROUP: "open_meta_ai_for_group",
        TEE_META_AI_GROUP: "tee_meta_ai_group",
        SIDE_CHAT: "side_chat",
        MANUS: "manus",
        HATCH: "hatch",
        MUSE: "muse",
        GROUP_MUSE: "group_muse",
        THIRD_PARTY: "3p_bot",
        SUPPORT: "wa_ias",
      }),
      s = new Map([
        ["MUSE", e.MUSE],
        ["GROUP_MUSE", e.GROUP_MUSE],
      ]);
    function u(t) {
      var n, r;
      if (t == null) return null;
      var a = (n = (r = s.get(t)) != null ? r : e.cast(t)) != null ? n : null;
      return a === e.GROUP_MUSE &&
        !o("WAWebGroupMuseDisplayGating").isGroupMuseDisplayEnabled()
        ? null
        : a;
    }
    function c(t) {
      var n, r;
      return t == null
        ? null
        : (n = (r = s.get(t)) != null ? r : e.cast(t)) != null
          ? n
          : null;
    }
    function d(t) {
      var n = u(t);
      return n === e.GROUP_MUSE ? null : n;
    }
    var m = new Set([e.MUSE, e.GROUP_MUSE]);
    function p(e) {
      return m.has(u(e));
    }
    function _(t, n) {
      return (
        n === e.MUSE ||
        (n === e.HATCH && !t.equals(o("WAWebBotUtils").HATCH_BOT_FBID_WID))
      );
    }
    ((l.BotProduct = e),
      (l.botProductFromServerValue = u),
      (l.ungatedBotProductFromServerValue = c),
      (l.groupAgentRenderedProduct = d),
      (l.usesMuseGroupTosNotice = p),
      (l.isMuseAgentProduct = _));
  },
  98,
);
