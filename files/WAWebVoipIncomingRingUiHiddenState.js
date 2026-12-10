__d(
  "WAWebVoipIncomingRingUiHiddenState",
  ["WAWebEventEmitter"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = new (r("WAWebEventEmitter"))(),
      s = !1;
    function u() {
      return s;
    }
    function c(t) {
      s !== t && ((s = t), e.trigger("change", t));
    }
    ((l.WAWebVoipIncomingRingUiHiddenEmitter = e),
      (l.isIncomingRingUiHidden = u),
      (l.setIncomingRingUiHidden = c));
  },
  98,
);
