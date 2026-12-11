__d(
  "WAWebGroupHistoryRestrictionHelper",
  [
    "WAWebBotUtils",
    "WAWebGroupAgentProfileRouting",
    "WAWebGroupHistoryGating",
    "WAWebWidFactory",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return (
        o("WAWebBotUtils").isMetaAiBot(e) ||
        o("WAWebBotUtils").isWidTeeGroupMetaBotFbidWid(e) ||
        o("WAWebBotUtils").isWidStandardGroupAgentFbidWid(e)
      );
    }
    function s(t) {
      return (
        e(t) &&
        !(
          o("WAWebGroupAgentProfileRouting").isViewerOwnLiveMuseAgent(t) &&
          o("WAWebGroupHistoryGating").isMuseGroupHistoryShareEnabled()
        )
      );
    }
    function u(e, t) {
      return (
        !t &&
        o("WAWebGroupAgentProfileRouting").isViewerOwnLiveMuseAgent(e) &&
        o("WAWebGroupHistoryGating").isMuseGroupHistoryShareEnabled()
      );
    }
    function c(e, t) {
      var n = [],
        r = [];
      for (var a of e)
        u(a, t) ? n.push(o("WAWebWidFactory").asUserWidOrThrow(a)) : r.push(a);
      return babelHelpers.extends({}, d(r), { museAgentReceivers: n });
    }
    function d(t, n) {
      n === void 0 && (n = e);
      var r = [],
        a = [];
      for (var i of t)
        n(i)
          ? a.push(o("WAWebWidFactory").asUserWidOrThrow(i))
          : r.push(o("WAWebWidFactory").asUserWidOrThrow(i));
      return { historyReceivers: r, nonHistoryReceivers: a };
    }
    function m(t, n) {
      return t.some(function (t) {
        var r = t.id;
        return !e(r) || u(r, n);
      });
    }
    ((l.isHistoryRestrictedWid = e),
      (l.isPostJoinHistoryRestrictedWid = s),
      (l.isOwnMuseAgentAddHistoryReceiver = u),
      (l.filterAddParticipants = c),
      (l.filterParticipants = d),
      (l.hasAddHistoryReceivers = m));
  },
  98,
);
