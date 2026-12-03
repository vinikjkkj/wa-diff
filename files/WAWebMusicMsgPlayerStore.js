__d(
  "WAWebMusicMsgPlayerStore",
  [
    "fbt",
    "WAWebBoolFunc",
    "WAWebEventEmitter",
    "WAWebFrontendMsgGetters",
    "WAWebMsgCollection",
    "WAWebMsgType",
    "WAWebMusicChatsConsumptionRefresherLoadable",
    "WAWebMusicPlaybackLogger",
    "WAWebMusicPlaybackUtils",
    "WAWebNetworkStatus",
    "WAWebPttAudioChannels",
    "WAWebToast.react",
    "WAWebToastManager",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u = e || (e = o("react")),
      c = 300,
      d = 6,
      m = 3e4,
      p = { positionMs: 0, status: "idle" },
      _ = {
        msg: null,
        pauseReason: "user_initiated",
        playId: 0,
        playRequestedAtMs: null,
        positionMs: 0,
        resumePositionMs: 0,
        status: "idle",
        volume: 1,
      },
      f = (function (e) {
        function t() {
          for (var t, n = arguments.length, r = new Array(n), a = 0; a < n; a++)
            r[a] = arguments[a];
          return (
            (t = e.call.apply(e, [this].concat(r)) || this),
            (t.$MusicMsgPlayerStore$p_1 = _),
            (t.$MusicMsgPlayerStore$p_2 = p),
            (t.$MusicMsgPlayerStore$p_3 = new Map()),
            (t.$MusicMsgPlayerStore$p_4 = null),
            (t.$MusicMsgPlayerStore$p_5 = null),
            (t.$MusicMsgPlayerStore$p_6 = null),
            (t.$MusicMsgPlayerStore$p_7 = null),
            (t.$MusicMsgPlayerStore$p_8 = new WeakSet()),
            (t.subscribe = function (e) {
              return (
                t.on("change", e),
                function () {
                  t.off("change", e);
                }
              );
            }),
            (t.$MusicMsgPlayerStore$p_10 = function (e) {
              e === t.$MusicMsgPlayerStore$p_1.msg &&
                (t.$MusicMsgPlayerStore$p_3.delete(e.id.toString()), t.stop());
            }),
            (t.$MusicMsgPlayerStore$p_11 = function (e) {
              e === t.$MusicMsgPlayerStore$p_1.msg &&
                e.type !== o("WAWebMsgType").MSG_TYPE.MUSIC &&
                (t.$MusicMsgPlayerStore$p_3.delete(e.id.toString()), t.stop());
            }),
            (t.$MusicMsgPlayerStore$p_13 = function (e) {
              e.active || t.stop();
            }),
            babelHelpers.assertThisInitialized(t) ||
              babelHelpers.assertThisInitialized(t)
          );
        }
        babelHelpers.inheritsLoose(t, e);
        var n = t.prototype;
        return (
          (n.getState = function () {
            return this.$MusicMsgPlayerStore$p_1;
          }),
          (n.getPlayback = function (t) {
            var e;
            return ((e = this.$MusicMsgPlayerStore$p_1.msg) == null
              ? void 0
              : e.id.equals(t)) === !0
              ? this.$MusicMsgPlayerStore$p_2
              : p;
          }),
          (n.play = function (t) {
            var e = this,
              n,
              r;
            if (C(t)) {
              var a = this.$MusicMsgPlayerStore$p_1.status;
              if (
                !(
                  this.$MusicMsgPlayerStore$p_1.msg === t &&
                  (a === "loading" || a === "playing")
                )
              ) {
                var i =
                    this.$MusicMsgPlayerStore$p_1.msg === t && a === "paused",
                  l = b(t);
                if (l != null) {
                  y(l);
                  return;
                }
                (this.$MusicMsgPlayerStore$p_1.msg != null &&
                  this.$MusicMsgPlayerStore$p_1.msg !== t &&
                  this.stop(),
                  this.$MusicMsgPlayerStore$p_9(),
                  (this.$MusicMsgPlayerStore$p_4 = o(
                    "WAWebPttAudioChannels",
                  ).MainAudioChannel.claim(this, function () {
                    return e.pause("product_initiated");
                  })),
                  o("WAWebMsgCollection").MsgCollection.on(
                    "remove",
                    this.$MusicMsgPlayerStore$p_10,
                  ),
                  t.on("change:type", this.$MusicMsgPlayerStore$p_11),
                  this.$MusicMsgPlayerStore$p_12(),
                  (this.$MusicMsgPlayerStore$p_5 = o(
                    "WAWebFrontendMsgGetters",
                  ).getMaybeChat(t)),
                  (n = this.$MusicMsgPlayerStore$p_5) == null ||
                    n.on("change:active", this.$MusicMsgPlayerStore$p_13));
                var s =
                  (r = this.$MusicMsgPlayerStore$p_3.get(t.id.toString())) !=
                  null
                    ? r
                    : 0;
                (this.$MusicMsgPlayerStore$p_14({
                  msg: t,
                  playId: i
                    ? this.$MusicMsgPlayerStore$p_1.playId
                    : this.$MusicMsgPlayerStore$p_1.playId + 1,
                  playRequestedAtMs: Date.now(),
                  positionMs: s,
                  resumePositionMs: s,
                  status: "loading",
                  volume: 1,
                }),
                  this.$MusicMsgPlayerStore$p_15());
              }
            }
          }),
          (n.onError = function (t) {
            var e = this;
            if (this.$MusicMsgPlayerStore$p_1.msg === t) {
              if (this.$MusicMsgPlayerStore$p_1.status === "paused") {
                this.$MusicMsgPlayerStore$p_16(t);
                return;
              }
              if ((this.stop(), this.$MusicMsgPlayerStore$p_8.has(t))) {
                (this.$MusicMsgPlayerStore$p_8.delete(t), g());
                return;
              }
              this.$MusicMsgPlayerStore$p_8.add(t);
              var n = function () {
                e.$MusicMsgPlayerStore$p_1.msg == null
                  ? e.play(t)
                  : e.$MusicMsgPlayerStore$p_8.delete(t);
              };
              (t.once("change:musicData", n),
                o("WAWebMusicChatsConsumptionRefresherLoadable")
                  .refreshMusicChatsConsumptionLoadable([t.id.toString()], {
                    force: !0,
                  })
                  .catch(o("WAWebBoolFunc").returnFalse)
                  .then(function (r) {
                    r ||
                      (t.off("change:musicData", n),
                      e.$MusicMsgPlayerStore$p_8.delete(t),
                      g());
                  }));
            }
          }),
          (n.onPlayerLoadError = function (t) {
            if (this.$MusicMsgPlayerStore$p_1.msg === t) {
              if (this.$MusicMsgPlayerStore$p_1.status === "paused") {
                this.$MusicMsgPlayerStore$p_16(t);
                return;
              }
              (this.stop(), this.$MusicMsgPlayerStore$p_8.delete(t), g());
            }
          }),
          (n.$MusicMsgPlayerStore$p_16 = function (t) {
            (this.stop(), this.$MusicMsgPlayerStore$p_8.delete(t));
          }),
          (n.onPlayRequestFailed = function (t) {
            this.$MusicMsgPlayerStore$p_1.status === "loading" &&
              this.onError(t);
          }),
          (n.onPlaying = function (t) {
            this.$MusicMsgPlayerStore$p_1.msg === t &&
              this.$MusicMsgPlayerStore$p_1.status === "loading" &&
              (this.$MusicMsgPlayerStore$p_17(),
              this.$MusicMsgPlayerStore$p_8.delete(t),
              this.$MusicMsgPlayerStore$p_14({ status: "playing" }),
              o("WAWebMusicPlaybackLogger").logMusicPlayback(t));
          }),
          (n.onProgress = function (t, n, r) {
            if (
              !(
                this.$MusicMsgPlayerStore$p_1.msg !== t ||
                this.$MusicMsgPlayerStore$p_1.status !== "playing"
              )
            ) {
              if (r != null && n >= r) {
                this.onEnded(t);
                return;
              }
              var e = Math.max(n, 0);
              (this.$MusicMsgPlayerStore$p_3.set(t.id.toString(), e),
                this.$MusicMsgPlayerStore$p_14({ positionMs: e }));
            }
          }),
          (n.seek = function (t, n) {
            this.$MusicMsgPlayerStore$p_1.msg === t &&
              (this.$MusicMsgPlayerStore$p_3.set(t.id.toString(), n),
              this.$MusicMsgPlayerStore$p_14({
                positionMs: n,
                resumePositionMs: n,
              }));
          }),
          (n.onEnded = function (t) {
            this.$MusicMsgPlayerStore$p_1.msg === t &&
              (this.$MusicMsgPlayerStore$p_3.delete(t.id.toString()),
              this.stop());
          }),
          (n.pause = function (t) {
            var e = this;
            t === void 0 && (t = "user_initiated");
            var n = this.$MusicMsgPlayerStore$p_1,
              r = n.msg,
              o = n.status;
            r == null ||
              (o !== "playing" && o !== "loading") ||
              this.$MusicMsgPlayerStore$p_18(function () {
                (e.$MusicMsgPlayerStore$p_19(),
                  e.$MusicMsgPlayerStore$p_14({
                    pauseReason: t,
                    status: "paused",
                    volume: 1,
                  }));
              });
          }),
          (n.stop = function () {
            (this.$MusicMsgPlayerStore$p_9(),
              this.$MusicMsgPlayerStore$p_19(),
              this.$MusicMsgPlayerStore$p_12(),
              this.$MusicMsgPlayerStore$p_14(
                babelHelpers.extends({}, _, {
                  playId: this.$MusicMsgPlayerStore$p_1.playId,
                }),
              ));
          }),
          (n.clearResumePositions = function () {
            this.$MusicMsgPlayerStore$p_3.clear();
          }),
          (n.$MusicMsgPlayerStore$p_18 = function (t) {
            var e = this;
            this.$MusicMsgPlayerStore$p_9();
            var n = 0,
              r = function () {
                if ((n++, n >= d)) {
                  ((e.$MusicMsgPlayerStore$p_6 = null), t());
                  return;
                }
                (e.$MusicMsgPlayerStore$p_14({ volume: 1 - n / d }),
                  (e.$MusicMsgPlayerStore$p_6 = self.setTimeout(r, c / d)));
              };
            this.$MusicMsgPlayerStore$p_6 = self.setTimeout(r, c / d);
          }),
          (n.$MusicMsgPlayerStore$p_9 = function () {
            this.$MusicMsgPlayerStore$p_6 != null &&
              (self.clearTimeout(this.$MusicMsgPlayerStore$p_6),
              (this.$MusicMsgPlayerStore$p_6 = null));
          }),
          (n.$MusicMsgPlayerStore$p_15 = function () {
            var e = this;
            this.$MusicMsgPlayerStore$p_17();
            var t = this.$MusicMsgPlayerStore$p_1,
              n = t.msg,
              r = t.playId;
            this.$MusicMsgPlayerStore$p_7 = self.setTimeout(function () {
              ((e.$MusicMsgPlayerStore$p_7 = null),
                n != null &&
                  e.$MusicMsgPlayerStore$p_1.playId === r &&
                  e.$MusicMsgPlayerStore$p_1.status === "loading" &&
                  e.onPlayerLoadError(n));
            }, m);
          }),
          (n.$MusicMsgPlayerStore$p_17 = function () {
            this.$MusicMsgPlayerStore$p_7 != null &&
              (self.clearTimeout(this.$MusicMsgPlayerStore$p_7),
              (this.$MusicMsgPlayerStore$p_7 = null));
          }),
          (n.$MusicMsgPlayerStore$p_19 = function () {
            var e, t;
            (this.$MusicMsgPlayerStore$p_17(),
              (e = this.$MusicMsgPlayerStore$p_4) == null || e.call(this),
              (this.$MusicMsgPlayerStore$p_4 = null),
              o("WAWebMsgCollection").MsgCollection.off(
                "remove",
                this.$MusicMsgPlayerStore$p_10,
              ),
              (t = this.$MusicMsgPlayerStore$p_1.msg) == null ||
                t.off("change:type", this.$MusicMsgPlayerStore$p_11));
          }),
          (n.$MusicMsgPlayerStore$p_12 = function () {
            var e;
            ((e = this.$MusicMsgPlayerStore$p_5) == null ||
              e.off("change:active", this.$MusicMsgPlayerStore$p_13),
              (this.$MusicMsgPlayerStore$p_5 = null));
          }),
          (n.$MusicMsgPlayerStore$p_14 = function (t) {
            this.$MusicMsgPlayerStore$p_1 = babelHelpers.extends(
              {},
              this.$MusicMsgPlayerStore$p_1,
              t,
            );
            var e = this.$MusicMsgPlayerStore$p_1,
              n = e.positionMs,
              r = e.status;
            ((n !== this.$MusicMsgPlayerStore$p_2.positionMs ||
              r !== this.$MusicMsgPlayerStore$p_2.status) &&
              (this.$MusicMsgPlayerStore$p_2 = { positionMs: n, status: r }),
              this.trigger("change"));
          }),
          t
        );
      })(r("WAWebEventEmitter"));
    function g() {
      y(h());
    }
    function h() {
      return s._(/*BTDS*/ "");
    }
    function y(e) {
      o("WAWebToastManager").ToastManager.open(
        u.jsx(o("WAWebToast.react").Toast, { msg: e }),
      );
    }
    function C(e) {
      var t = e.musicData;
      return (
        t != null &&
        o("WAWebMusicPlaybackUtils").getMusicMessageUnplayableReason(t) == null
      );
    }
    function b(e) {
      var t = e.musicData;
      if (!r("WAWebNetworkStatus").online) return s._(/*BTDS*/ "");
      var n = t == null ? void 0 : t.musicContentMediaId;
      return n == null || n === "" ? h() : null;
    }
    var v = new f();
    l.MusicMsgPlayer = v;
  },
  226,
);
