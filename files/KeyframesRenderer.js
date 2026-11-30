__d(
  "KeyframesRenderer",
  [
    "invariant",
    "ErrorGuard",
    "KFLoaderUtils",
    "KeyframesCanvasPolyfills",
    "KeyframesCanvasPool",
    "KeyframesCanvasUtils",
    "KeyframesDimensions",
    "KeyframesLoop",
    "KeyframesTrackMattes",
    "KeyframesTween",
    "KeyframesVideoManager",
    "gkx",
    "nullthrows",
    "performanceNow",
    "promiseDone",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u,
      c,
      d = 1,
      m = { ERROR_FRAMEDROP: "ERROR_FRAMEDROP" },
      p = 60,
      _ = 1e3 / p,
      f = 1,
      g = "source-over";
    function h(e, t) {
      return r("gkx")("21037")
        ? (u || (u = r("ErrorGuard"))).guard(e, { name: t })
        : e;
    }
    var y = (function () {
      function e(e, t) {
        (t === void 0 && (t = 100),
          (this.$3 = !1),
          (this.$4 = 0),
          (this.$1 = e),
          (this.$2 = t));
      }
      var t = e.prototype;
      return (
        (t.callOrIgnoreThrottled = function () {
          if ((c || (c = r("performanceNow")))() >= this.$4) {
            for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++)
              t[n] = arguments[n];
            this.$5(t);
          } else this.$3 = !0;
        }),
        (t.callIfIgnored = function () {
          if (this.$3) {
            for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++)
              t[n] = arguments[n];
            this.$5(t);
          }
        }),
        (t.callImmediately = function () {
          for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++)
            t[n] = arguments[n];
          this.$5(t);
        }),
        (t.resetThrottling = function () {
          this.$4 = 0;
        }),
        (t.$5 = function (t) {
          ((this.$3 = !1),
            (this.$4 = (c || (c = r("performanceNow")))() + this.$2),
            this.$1.apply(null, t));
        }),
        e
      );
    })();
    function C(e, t) {
      if (e.pluginsLoader) {
        e.pluginsLoader.instances.forEach(t);
        for (var n = e.subassets.length - 1; 0 <= n; n--) C(e.subassets[n], t);
      }
    }
    function b(e, t, n, r) {
      if (e.pluginsLoader) {
        for (var o = e.pluginsLoader.instances.length - 1; 0 <= o; o--)
          e.pluginsLoader.instances[o].animationWillRenderLayer(t, n, r);
        for (var a = e.subassets.length - 1; 0 <= a; a--)
          b(e.subassets[a], t, n, r);
      }
    }
    function v(e, t, n, r) {
      (e.save(),
        e.beginPath(),
        e.arc(t, n, r, 0, 2 * Math.PI, !0),
        e.closePath(),
        e.clip(),
        e.clearRect(t - r, n - r, r * 2, r * 2),
        e.restore());
    }
    function S(t, n, r, a) {
      var i,
        l = (e || (e = o("KeyframesTween"))).maybeTweenPoint2(t, n.rampStart()),
        s = e.maybeTweenPoint2(t, n.rampEnd()),
        u = n.colors(),
        c = n.positions();
      if (
        (u && c
          ? ((u = (e || (e = o("KeyframesTween"))).maybeTweenColorArray(t, u)),
            (c = e.maybeTweenScalarArray(t, c)))
          : ((u = [
              (e || (e = o("KeyframesTween"))).maybeTweenColor(
                t,
                n.colorStart(),
              ),
              e.maybeTweenColor(t, n.colorEnd()),
            ]),
            (c = [0, 1])),
        n.type() === d)
      ) {
        var m = n.highlightLength();
        m =
          m !== null
            ? (e || (e = o("KeyframesTween"))).maybeTweenScalar(t, m)
            : 0;
        var p = n.highlightAngle();
        p =
          p !== null
            ? (e || (e = o("KeyframesTween"))).maybeTweenScalar(
                t,
                n.highlightAngle(),
              )
            : 0;
        var _ = l.x,
          f = l.y,
          g = Math.sqrt(Math.pow(l.x - s.x, 2) + Math.pow(l.y - s.y, 2)),
          h = Math.acos((s.x - _) / g),
          y = _ + g * m * Math.cos(h - p),
          C = f - g * m * Math.sin(h - p),
          b = 0;
        (m !== 0 &&
          (r.clip(),
          (r.fillStyle = o("KeyframesCanvasUtils").getCanvasStyle(
            u[u.length - 1],
          )),
          r.fill(),
          v(r, _, f, g)),
          (i = r.createRadialGradient(y, C, b, _, f, g)));
      } else i = r.createLinearGradient(l.x, l.y, s.x, s.y);
      for (var S = 0, R = u.length; S < R; S++)
        i.addColorStop(c[S], o("KeyframesCanvasUtils").getCanvasStyle(u[S]));
      return i;
    }
    function R(t, n, a, i, l, s, u, c, d) {
      if (
        (d === void 0 && (d = f),
        !(u < Math.max(s.fromProgress(), 0) || u > Math.min(s.toProgress(), 1)))
      ) {
        try {
          c && c.maybeInstantiatePluginsForLayer(s);
        } catch (e) {}
        var m = t,
          p,
          _ = s.isTrackMatte(),
          h = s.trackMatteType();
        if (_ || h !== 0) {
          var y = m.getTransform();
          ((p = n.getCanvas()),
            p.ctx.setTransform(y.a, y.b, y.c, y.d, y.e, y.f),
            (p.isTrackMatte = _),
            (p.trackMatteType = h),
            (p.ctx.globalCompositeOperation = g),
            (m = p.ctx));
        }
        m.save();
        var C = s.position();
        if (C) {
          var b = (e || (e = o("KeyframesTween"))).tweenPointOnPath(u, C),
            v = b.x,
            L = b.y;
          m.translate(v, L);
        } else {
          var E = s.xPosition();
          E &&
            m.translate(
              (e || (e = o("KeyframesTween"))).maybeTweenScalar(u, E),
              0,
            );
          var k = s.yPosition();
          k &&
            m.translate(
              0,
              (e || (e = o("KeyframesTween"))).maybeTweenScalar(u, k),
            );
        }
        var I = s.rotation();
        I && m.rotate((e || (e = o("KeyframesTween"))).maybeTweenScalar(u, I));
        var T = s.scale();
        if (T) {
          var D = (e || (e = o("KeyframesTween"))).maybeTweenPoint2(u, T),
            x = D.x,
            $ = D.y;
          m.scale(x, $);
        }
        var P = s.anchorPoint();
        if (P) {
          var N = (e || (e = o("KeyframesTween"))).maybeTweenPoint2(u, P),
            M = N.x,
            w = N.y;
          m.translate(-M, -w);
        }
        var A = s.opacity();
        ((A =
          A != null
            ? (e || (e = o("KeyframesTween"))).maybeTweenScalar(u, A)
            : 1),
          (m.globalAlpha = A * d));
        var F = !1;
        if (c) {
          var O = c.getPluginsForLayer(s.id());
          if (O)
            for (var B = 0; B < O.length; B++)
              (O[B].render(m, u), (F = F || O[B].rendersLayer));
        }
        if (
          (s.clippingPath() &&
            (o("KeyframesCanvasUtils").drawPath(
              m,
              (e || (e = o("KeyframesTween"))).maybeTweenPath(
                u,
                s.clippingPath(),
              ),
            ),
            m.clip()),
          !F && s.path())
        ) {
          o("KeyframesCanvasUtils").drawPath(
            m,
            (e || (e = o("KeyframesTween"))).maybeTweenPath(u, s.path()),
          );
          var W = s.gradient(),
            q = s.fillColor(),
            U = !1,
            V = !1;
          if (
            (W
              ? ((m.fillStyle = S(u, W, m)), (U = !0))
              : q &&
                ((m.fillStyle = o("KeyframesCanvasUtils").getCanvasStyle(
                  (e || (e = o("KeyframesTween"))).maybeTweenColor(u, q),
                )),
                (U = !0)),
            s.strokeWidth())
          ) {
            var H = (e || (e = o("KeyframesTween"))).maybeTweenScalar(
              u,
              s.strokeWidth(),
            );
            H > 0 &&
              ((m.strokeStyle = o("KeyframesCanvasUtils").getCanvasStyle(
                (e || (e = o("KeyframesTween"))).maybeTweenColor(
                  u,
                  s.strokeColor(),
                ),
              )),
              (m.lineJoin = o("KeyframesCanvasUtils").LINE_JOINS[
                s.strokeLineJoin()
              ]),
              (m.lineCap = o("KeyframesCanvasUtils").getCanvasLineCap(
                s.strokeLineCap(),
              )),
              (m.lineWidth = H),
              (V = !0));
          }
          s.vectorCompositeOrder() === 0
            ? (U && m.fill(), V && m.stroke())
            : (V && m.stroke(), U && m.fill());
        }
        var G = s.bitmapIndex(),
          z = a[G];
        z && z.width !== 0 && z.height !== 0 && m.drawImage(z, 0, 0);
        var j = s.videoIndex(),
          K = i[j];
        K != null && m.drawImage(K, 0, 0, K.width, K.height);
        var Q = s.subdocumentIndex();
        if (l[Q]) {
          var X = l[Q].doc.size();
          (m.save(),
            m.beginPath(),
            m.rect(0, 0, X.width(), X.height()),
            m.clip(),
            R(
              m,
              n,
              l[Q].bitmaps,
              l[Q].videos,
              l[Q].subassets,
              l[Q].doc.rootLayer(),
              u - s.progressOffset(),
              l[Q].pluginsLoader,
              A * d,
            ),
            m.restore());
        }
        for (var Y, J, Z = 0; Z < s.sublayersLength(); Z++) {
          var ee = R(m, n, a, i, l, s.sublayers(Z), u, c, A * d);
          if (!Y && ee && ee.trackMatteType !== void 0) Y = ee;
          else if (Y && ee && ee.isTrackMatte !== void 0) {
            var te = m.getTransform();
            (m.setTransform(1, 0, 0, 1, 0, 0),
              Y.ctx.setTransform(1, 0, 0, 1, 0, 0),
              (J = ee),
              (Y.ctx.globalCompositeOperation = r("KeyframesTrackMattes")[
                Y.trackMatteType === void 0 ? 1 : Y.trackMatteType
              ]),
              Y.ctx.drawImage(J.canvas, 0, 0),
              m.drawImage(Y.canvas, 0, 0),
              m.setTransform(te.a, te.b, te.c, te.d, te.e, te.f),
              (Y = void 0),
              (J = void 0));
          } else
            Y && !ee
              ? (m.drawImage(Y.canvas, 0, 0), (Y = void 0), (J = void 0))
              : ee &&
                ee.isTrackMatte !== void 0 &&
                ((Y = void 0), (J = void 0));
        }
        return (m.restore(), p);
      }
    }
    var L = (function () {
      function e(e, t) {
        var n = this;
        ((this.$5 = 0),
          (this.$6 = 0),
          (this.$8 = !1),
          (this.$9 = !1),
          (this.$10 = !1),
          (this.$11 = 0),
          (this.$16 = !1),
          (this.$17 = 0),
          (this.$18 = 1),
          (this.$19 = 1),
          (this.$21 = 1),
          (this.$22 = 0),
          (this.$26 = function (e) {
            ((n.$12 || n.$15) && n.$34(e),
              n.$16
                ? (n.$10 && n.$32(),
                  n.$24.renderProgress(n.$11),
                  n.$33(n.$11),
                  (n.$11 += e / n.$5),
                  n.$14 && n.$14.callOrIgnoreThrottled(n.$17),
                  n.$11 >= n.$21 &&
                    ((n.$11 %= n.$21),
                    (n.$19 = Math.max(0, n.$19 - 1)),
                    n.$15 && n.$15.finish(),
                    n.$19 === 0
                      ? n.pause()
                      : (n.$24.seekToProgress(0),
                        n.$15 && n.$15.start(),
                        (n.$11 += n.$22)),
                    n.$13 && n.$13(n.$19),
                    n.$30()))
                : n.redrawIfNeeded());
          }),
          (this.$33 = h(function (e) {
            ((e >= 0 && e <= 1) || s(0, 750, e),
              n.$3.clearRect(
                0,
                0,
                n.$23.width.intrinsic,
                n.$23.height.intrinsic,
              ),
              n.$1.pluginsLoader && b(n.$1, e, n.$16, n.$8),
              n.$4.clearAllAllocated(),
              n.$4.freeAll(),
              R(
                n.$3,
                n.$4,
                n.$1.bitmaps,
                n.$1.videos,
                n.$1.subassets,
                n.$20,
                e,
                n.$1.pluginsLoader,
              ),
              (n.$17 = e),
              (n.$9 = !1),
              n.$15 && n.$15.addFrame());
          }, "KeyframesRenderer: _renderProgress()")),
          (this.$32 = h(function () {
            ((n.$2.width = n.$23.width.physical),
              (n.$2.height = n.$23.height.physical),
              (n.$2.style.width = n.$23.width.logical + "px"),
              (n.$2.style.height = n.$23.height.logical + "px"),
              n.$3.setTransform(1, 0, 0, 1, 0, 0),
              n.$3.scale(
                n.$23.width.getPhysicalChangeRatio(),
                n.$23.height.getPhysicalChangeRatio(),
              ),
              n.$4.resizeAll(),
              (n.$10 = !1),
              (n.$9 = !0));
          }, "KeyframesRenderer: _resize()")),
          (this.$23 = new (r("KeyframesDimensions"))(
            e.doc.size().width(),
            e.doc.size().height(),
          )),
          (this.$4 = new (r("KeyframesCanvasPool"))(this.$23)),
          (this.$2 = document.createElement("canvas")),
          (this.$3 = r("nullthrows")(this.$2.getContext("2d"))),
          o("KeyframesCanvasPolyfills").addGetTransformPolyfill(this.$3),
          (this.$7 = new (r("KeyframesLoop"))(this.$26)),
          (this.$15 = t),
          (this.$24 = new (r("KeyframesVideoManager"))(e)),
          this.setDecodedAsset(e),
          this.$27(),
          (this.$25 = Promise.resolve()));
      }
      var t = e.prototype;
      return (
        (t.play = function () {
          return (
            this.$16 ||
              ((this.$16 = !0),
              this.isFinished() &&
                ((this.$19 = this.$18), (this.$11 = this.$22)),
              this.$15 && this.$15.start(),
              this.$7.start()),
            this
          );
        }),
        (t.pause = function () {
          return (
            this.$16 &&
              ((this.$16 = !1),
              this.$15 && this.$15.pause(),
              this.$9
                ? this.$28()
                : (this.$7.cancel(),
                  this.$14 && this.$14.callIfIgnored(this.$17))),
            this.$24.pause(),
            this.$29(this.$24.seekToProgress(this.$17)),
            b(this.$1, this.$17, this.$16, this.$8),
            this
          );
        }),
        (t.isPlaying = function () {
          return this.$16;
        }),
        (t.isFinished = function () {
          return this.$19 === 0;
        }),
        (t.isMuted = function () {
          return this.$8;
        }),
        (t.mute = function () {
          ((this.$8 = !0), this.$24.mute());
        }),
        (t.unMute = function () {
          ((this.$8 = !1), this.$24.unMute());
        }),
        (t.repeatCount = function (t) {
          return ((this.$18 = this.$19 = Math.max(1, t)), this);
        }),
        (t.repeatForever = function () {
          return this.repeatCount(1 / 0);
        }),
        (t.getRepeatsRemaining = function () {
          return this.$19;
        }),
        (t.seekToProgress = function (t) {
          var e = this;
          return (
            (t >= 0 && t <= 1) || s(0, 749, t),
            this.$14 && this.$14.resetThrottling(),
            (this.$17 = this.$11 = t),
            this.$29(
              this.$24.seekToProgress(t).then(function () {
                return e.$28();
              }),
            ),
            t === 0 && this.$30(),
            this.$28(),
            this
          );
        }),
        (t.setStartAndEndAt = function (t, n) {
          if (t >= n) {
            var e = new Error("Cannot set the start time before the end time.");
            throw (e.stack, e);
          } else if (n <= t) {
            var r = new Error("Cannot set the end time before the start time.");
            throw (r.stack, r);
          }
          return ((this.$22 = t), (this.$21 = n), this);
        }),
        (t.setStartAt = function (t) {
          if (t >= this.$21) {
            var e = new Error("Cannot set the start time before the end time.");
            throw (e.stack, e);
          }
          return ((this.$22 = t), this);
        }),
        (t.setEndAt = function (t) {
          if (t <= this.$22) {
            var e = new Error("Cannot set the end time before the start time.");
            throw (e.stack, e);
          }
          return ((this.$21 = t), this);
        }),
        (t.getDuration = function () {
          return this.$5;
        }),
        (t.getFrameRate = function () {
          return this.$6;
        }),
        (t.getIntrinsicSize = function () {
          return [this.$23.width.intrinsic, this.$23.height.intrinsic];
        }),
        (t.getWidth = function () {
          return this.$23.width.logical;
        }),
        (t.getHeight = function () {
          return this.$23.height.logical;
        }),
        (t.setWidth = function (t) {
          return (this.$23.setWidth(t), this.$27(), this);
        }),
        (t.setHeight = function (t) {
          return (this.$23.setHeight(t), this.$27(), this);
        }),
        (t.getDecodedAsset = function () {
          return babelHelpers.extends({}, this.$1);
        }),
        (t.setDecodedAsset = function (t) {
          return (
            (this.$1 = t),
            (this.$5 = r("KFLoaderUtils").getDocumentDuration(t.doc)),
            (this.$6 = t.doc.frameRate()),
            (this.$20 = t.doc.rootLayer()),
            (this.$24 = new (r("KeyframesVideoManager"))(t)),
            this.$28(),
            this.$31(),
            this
          );
        }),
        (t.resetDimensions = function () {
          return (this.$23.reset(), this.$27(), this);
        }),
        (t.onError = function (t) {
          return ((this.$12 = t), this);
        }),
        (t.onRepeatEnd = function (t) {
          return ((this.$13 = t), this);
        }),
        (t.onProgress = function (t, n) {
          return ((this.$14 = t && new y(t, n)), this);
        }),
        (t.getProgress = function () {
          return this.$17;
        }),
        (t.getElement = function () {
          return this.$2;
        }),
        (t.hasPerformanceLogging = function () {
          return !!this.$15;
        }),
        (t.redrawIfNeeded = function () {
          return (
            (this.$10 || this.$9) &&
              (this.$10 && this.$32(),
              this.$9 && this.$33(this.$17),
              this.$14 && this.$14.callImmediately(this.$17)),
            this
          );
        }),
        (t.waitForVideoUpdate = async function () {
          await this.$25;
        }),
        (t.$29 = function (t) {
          ((this.$25 = t), r("promiseDone")(t));
        }),
        (t.$27 = function () {
          ((this.$10 = !0), this.$28());
        }),
        (t.$28 = function () {
          ((this.$9 = !0), this.$7.isRunning() || this.$7.start(1));
        }),
        (t.$31 = function () {
          C(this.$1, function (e) {
            return e.animationDidLoad();
          });
        }),
        (t.$30 = function () {
          var e = this;
          C(this.$1, function (t) {
            return t.animationWillRepeat(e.$11, e.$19);
          });
        }),
        (t.$34 = function (t) {
          var e = Math.round(t / _ - 1);
          e > 0 &&
            (this.$15 && this.$15.addFrameDrop(e),
            this.$12 && this.$12(m.ERROR_FRAMEDROP, e));
        }),
        e
      );
    })();
    l.default = L;
  },
  98,
);
