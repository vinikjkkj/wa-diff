__d(
  "WAWebHatchInteractionQPLTurnRegistry",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = 32,
      l = new Map(),
      s = new Map(),
      u = new Map(),
      c = new Map(),
      d = [];
    function m(e) {
      (l.set(e.requestId, e),
        s.set(e.chatId.toString(), e.requestId),
        u.set(e.requestId, e.requestId));
    }
    function p(e, t) {
      (e.messageIds.add(t), u.set(t, e.requestId));
    }
    function _(e, t) {
      ((e.replyId = t), s.delete(e.chatId.toString()), c.set(t, e.requestId));
    }
    function f(e) {
      l.delete(e.requestId);
      var t = e.chatId.toString();
      (s.get(t) === e.requestId && s.delete(t),
        e.messageIds.forEach(function (e) {
          u.delete(e);
        }));
      var n = e.replyId;
      n != null && (c.delete(n), S(n));
    }
    function g(e) {
      return l.get(e.requestId) === e;
    }
    function h() {
      return Array.from(l.values());
    }
    function y(e) {
      return R(s.get(e.toString()));
    }
    function C(e) {
      return R(u.get(e));
    }
    function b(e) {
      return R(c.get(e));
    }
    function v(e) {
      return d.includes(e);
    }
    function S(t) {
      (d.push(t), d.length > e && d.shift());
    }
    function R(e) {
      return e == null ? null : l.get(e);
    }
    ((i.HATCH_INTERACTION_RECENT_REPLY_LIMIT = e),
      (i.addHatchInteractionTurn = m),
      (i.addHatchInteractionTurnMessage = p),
      (i.pairHatchInteractionTurnReply = _),
      (i.removeHatchInteractionTurn = f),
      (i.isOpenHatchInteractionTurn = g),
      (i.getOpenHatchInteractionTurns = h),
      (i.getAwaitingHatchInteractionTurn = y),
      (i.getHatchInteractionTurnForSentMessage = C),
      (i.getHatchInteractionTurnForReply = b),
      (i.hasHatchInteractionReplyEnded = v));
  },
  66,
);
