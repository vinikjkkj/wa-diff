__d(
  "WAWebVoipUiBodyAudioToVideoTransition",
  ["WAWebMoveResizeConstants"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t = e.callState,
        n = e.compactSnapshot,
        r = e.isContextInPopoutWindow,
        o = e.isDocPip;
      return n != null && t != null && !r && !o ? n : null;
    }
    function s(e) {
      return e == null
        ? 0
        : o("WAWebMoveResizeConstants").MIN_HEIGHT_CHANGE_ANIMATION_DURATION;
    }
    ((l.getVisibleAudioToVideoOverlayCompactSnapshot = e),
      (l.getVideoAnimateInDelay = s));
  },
  98,
);
