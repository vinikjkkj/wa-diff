__d(
  "WAWebVoipMiniPlayerEffectsSlot",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = 280,
      l = 400;
    function s(t) {
      var n = t.callWidth,
        r = t.margin,
        o = t.viewportWidth;
      return n + e <= o - 2 * r;
    }
    function u(t) {
      var n = t.call,
        r = t.isRTL,
        o = t.margin,
        a = t.viewportWidth,
        i = n.width + e,
        s = r ? n.left - e : n.left;
      return {
        height: Math.max(n.height, l),
        left: Math.max(o, Math.min(s, a - o - i)),
        width: i,
      };
    }
    function c(e) {
      var t,
        n,
        r = e.isRTL,
        o = e.miniPlayer,
        a = e.slot,
        i = r ? o.left + o.width - a.callWidth : o.left;
      return {
        height: (t = a.callHeight) != null ? t : o.height,
        left: (n = a.leftWithoutSlot) != null ? n : i,
        width: a.callWidth,
      };
    }
    ((i.MINI_PLAYER_EFFECTS_SLOT_WIDTH = e),
      (i.MIN_MINI_PLAYER_HEIGHT_WITH_EFFECTS_SLOT = l),
      (i.canMiniPlayerAddEffectsSlot = s),
      (i.getMiniPlayerRectWithEffectsSlot = u),
      (i.getMiniPlayerRectWithoutEffectsSlot = c));
  },
  66,
);
