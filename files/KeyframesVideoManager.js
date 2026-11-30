__d(
  "KeyframesVideoManager",
  ["KeyframesVideoUtils"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 0.2,
      s = 100,
      u = [0.85, 1.15],
      c = (function () {
        function t(e) {
          ((this.$1 = e),
            (this.$3 = 1 / e.doc.frameRate()),
            (this.$2 = p(e.doc.rootLayer(), e)),
            (this.$4 = this.$5()));
        }
        var n = t.prototype;
        return (
          (n.getVideos = function () {
            return this.$1.videos;
          }),
          (n.getTimeWindows = function () {
            return this.$2;
          }),
          (n.forEach = function (t) {
            this.getVideos().forEach(t);
          }),
          (n.pause = function () {
            this.forEach(function (e) {
              e.pause();
            });
          }),
          (n.mute = function () {
            this.forEach(function (e) {
              e.muted = !0;
            });
          }),
          (n.unMute = function () {
            this.forEach(function (e) {
              e.muted = !1;
            });
          }),
          (n.renderProgress = function (n) {
            var t = this;
            this.$2.forEach(function (r, o) {
              var a = r.video,
                i = m(r, n),
                l = d(r, n),
                s = t.$1.doc.duration() * l,
                c = Math.abs(s - a.currentTime),
                p = t.$1.doc.duration() * (r.toProgress - r.fromProgress);
              if (c > e && a.currentTime < p && s < p) {
                var _ = (p - a.currentTime) / (p - s);
                _ >= u[0] && _ <= u[1] && t.changeVideoPlaybackRate(o, _);
              }
              i && a.paused
                ? a.play()
                : i == !1 && a.paused == !1 && (a.pause(), (a.currentTime = 0));
            });
          }),
          (n.$5 = function () {
            return this.$2.map(function (e) {
              var t = e.video;
              return f(
                function (e) {
                  t.playbackRate = e;
                },
                s,
                !0,
              );
            });
          }),
          (n.changeVideoPlaybackRate = function (t, n) {
            this.$4[t](n);
          }),
          (n.seekToProgress = async function (t) {
            var e = this,
              n = this.$2.map(async function (n) {
                var r = n.video,
                  a = 0;
                if (m(n, t)) {
                  var i = d(n, t);
                  a = _(e.$1.doc.duration() * i);
                }
                (r.pause(),
                  (r.currentTime = a),
                  await o("KeyframesVideoUtils").loadVideo(r, a));
              });
            await Promise.all(n);
          }),
          t
        );
      })();
    function d(e, t) {
      return t - e.fromProgress;
    }
    function m(e, t) {
      return t >= e.fromProgress && t <= e.toProgress;
    }
    function p(e, t) {
      var n = [],
        r = e.videoIndex();
      if (r != -1) {
        var o = t.videos[r],
          a = t.doc.videos(r);
        o != null &&
          n.push({
            fromProgress: e.fromProgress(),
            toProgress: e.toProgress(),
            name: a != null ? a.name() : null,
            video: o,
          });
      }
      for (var i = 0; i < e.sublayersLength(); i++)
        n = n.concat(p(e.sublayers(i), t));
      return n;
    }
    function _(e) {
      return Math.round(e * 100) / 100;
    }
    function f(e, t, n) {
      (t === void 0 && (t = 100), n === void 0 && (n = !1));
      var r;
      return function () {
        for (var o = arguments.length, a = new Array(o), i = 0; i < o; i++)
          a[i] = arguments[i];
        var l = function () {
            ((r = void 0), n || e.apply(void 0, a));
          },
          s = n && !r;
        (clearTimeout(r), (r = setTimeout(l, t)), s && e.apply(void 0, a));
      };
    }
    l.default = c;
  },
  98,
);
