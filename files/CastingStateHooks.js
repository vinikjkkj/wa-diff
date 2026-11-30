__d(
  "CastingStateHooks",
  ["CastingContext", "react"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = (e || (e = o("react"))).useContext;
    function u() {
      var e = s(o("CastingContext").CastingStateContext);
      return (e == null ? void 0 : e.receiverIsConnected) || !1;
    }
    function c() {
      var e = v();
      return e == null ? null : e.currentVideoID;
    }
    function d() {
      var e = c();
      return e != null;
    }
    function m() {
      var e = v();
      return e == null ? 0 : e.currentPosition || 0;
    }
    function p() {
      var e = v();
      return e == null ? 0 : e.currentDuration || 0;
    }
    function _() {
      var e = v();
      if (e == null) return !1;
      var t = e.currentPlaybackState;
      return t === "play" || t === "seeking";
    }
    function f() {
      var e = v();
      if (e == null) return !1;
      var t = e.currentPlaybackState;
      return t === "paused";
    }
    function g() {
      var e = s(o("CastingContext").CastingStateContext);
      return e == null || !e.receiverIsConnected
        ? !1
        : e.receiverIsMuted === !0;
    }
    function h() {
      var e = s(o("CastingContext").CastingStateContext);
      return e == null || !e.receiverIsConnected ? 0 : e.receiverVolume || 0;
    }
    function y() {
      var e = s(o("CastingContext").CastingStateContext);
      return e == null || !e.receiverIsConnected
        ? null
        : e.receiverFriendlyName;
    }
    function C() {
      var e = S();
      return e != null;
    }
    function b() {
      var e = R();
      return e == null ? null : e.currentAssetID;
    }
    function v() {
      var e = s(o("CastingContext").CastingStateContext),
        t = s(o("CastingContext").CastingExperienceStateContext);
      return e == null ||
        !e.receiverIsConnected ||
        (t == null ? void 0 : t.type) !== "video_channel"
        ? null
        : t;
    }
    function S() {
      var e = s(o("CastingContext").CastingStateContext),
        t = s(o("CastingContext").CastingExperienceStateContext);
      return e == null ||
        !e.receiverIsConnected ||
        (t == null ? void 0 : t.type) !== "photo"
        ? null
        : t;
    }
    function R() {
      var e = s(o("CastingContext").CastingStateContext),
        t = s(o("CastingContext").CastingExperienceStateContext);
      return e == null ||
        !e.receiverIsConnected ||
        (t == null ? void 0 : t.type) !== "photo_album"
        ? null
        : t;
    }
    ((l.useIsCastingConnected = u),
      (l.useCastingVideoID = c),
      (l.useIsCastingAnyVideo = d),
      (l.useCastingCurrentTime = m),
      (l.useCastingDuration = p),
      (l.useCastingIsPlaying = _),
      (l.useCastingIsPaused = f),
      (l.useCastingIsMuted = g),
      (l.useCastingVolume = h),
      (l.useCastingReceiverFriendlyName = y),
      (l.useIsCastingPhotoExperience = C),
      (l.useCastingAlbumAssetID = b));
  },
  98,
);
