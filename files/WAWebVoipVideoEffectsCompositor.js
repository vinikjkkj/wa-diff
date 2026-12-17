__d(
  "WAWebVoipVideoEffectsCompositor",
  [
    "WAWebVoipBackgroundBlurLevel",
    "WAWebVoipBackgroundBlurStrength",
    "WAWebVoipVideoEffectsShaders",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 0.5,
      s = 0.25,
      u = [0.33, 1],
      c = [0.33 + 0.67 * 0.25, 0.33 + 0.67 * 0.75],
      d = 3.48,
      m = 2,
      p = 40,
      _ = Math.pow(4, 2),
      f = 50,
      g = f / 4,
      h = 1280;
    function y(e, t) {
      for (var n = (t - 1) * 2, r = [], o = 0; o <= n; o++)
        r.push(Math.exp(-(o * o) / (2 * e * e)));
      for (var a = r[0], i = 1; i <= n; i++) a += 2 * r[i];
      var l = new Float32Array(t),
        s = new Float32Array(t);
      s[0] = r[0] / a;
      for (var u = 1; u < t; u++) {
        var c = 2 * u - 1,
          d = 2 * u,
          m = r[c] / a,
          p = r[d] / a;
        ((s[u] = m + p), (l[u] = (c * m + d * p) / s[u]));
      }
      return { offsets: l, weights: s };
    }
    function C(e) {
      var t = f * Math.pow(4, (e - 75) / 25),
        n = "quarter",
        r = t;
      r > g &&
        ((r /= 4), (n = "eighth"), r > g && ((r /= 4), (n = "sixteenth")));
      var o = Math.ceil(r / _);
      return { rounds: o, scale: n, sigma: Math.sqrt(r / o) };
    }
    function b(e) {
      var t = C(e),
        n = t.rounds,
        r = t.scale,
        a = t.sigma;
      return {
        rounds: n,
        scale: r,
        taps: y(a, o("WAWebVoipVideoEffectsShaders").GAUSSIAN_TAP_COUNT),
      };
    }
    function v(e, t, n, r) {
      var o = e / t,
        a = n / r;
      return a > o ? [o / a, 1] : [1, a / o];
    }
    function S(e, t) {
      return Math.max(1, Math.round(e * t));
    }
    var R = (function () {
      function t(e, t) {
        var n;
        ((this.$5 = null),
          (this.$19 = b(
            o("WAWebVoipBackgroundBlurStrength").getBlurLevelStrength(
              o("WAWebVoipBackgroundBlurLevel").DEFAULT_BACKGROUND_BLUR_LEVEL,
            ),
          )),
          (this.$20 = null),
          (this.$21 = null),
          (this.$22 = !1),
          (this.$24 = null),
          (this.$25 = null),
          (this.$26 = null),
          (this.$27 = null),
          (this.$28 = !1),
          (this.$29 = null),
          (this.$30 = null),
          (this.$31 = null),
          (this.$32 = null),
          (this.$33 = null),
          (this.$34 = !1),
          (this.$35 = 0),
          (this.$36 = 0),
          (this.$1 = e),
          (this.$2 = t),
          (this.$3 = P(t.createVertexArray(), "vertex array")),
          (this.$4 = L(
            t,
            (n = o("WAWebVoipVideoEffectsShaders")).MODEL_INPUT_FRAGMENT_SHADER,
          )),
          (this.$6 = L(t, n.MASK_UPDATE_FRAGMENT_SHADER)),
          (this.$7 = L(t, n.MASK_ERODE_FRAGMENT_SHADER)),
          (this.$8 = L(t, n.MASK_DILATE_FRAGMENT_SHADER)),
          (this.$9 = L(t, n.BACKGROUND_DOWNSAMPLE_FRAGMENT_SHADER)),
          (this.$10 = L(t, n.GAUSSIAN_BLUR_FRAGMENT_SHADER)),
          (this.$11 = L(t, n.COMPOSITE_FRAGMENT_SHADER)),
          (this.$12 = L(t, n.IMAGE_COMPOSITE_FRAGMENT_SHADER)),
          (this.$13 = L(t, n.IMAGE_COVER_FRAGMENT_SHADER)),
          (this.$14 = L(t, n.IMAGE_SHRINK_FRAGMENT_SHADER)),
          (this.$15 = L(t, n.MASK_TILE_BOUNDS_H_FRAGMENT_SHADER)),
          (this.$16 = L(t, n.MASK_TILE_BOUNDS_V_FRAGMENT_SHADER)),
          (this.$17 = k(t, t.LINEAR)),
          (this.$18 = k(t, t.NEAREST)),
          (this.$23 =
            t.getExtension("EXT_color_buffer_float") != null
              ? { internal: t.RGBA16F, type: t.HALF_FLOAT }
              : { internal: t.RGBA8, type: t.UNSIGNED_BYTE }));
      }
      var n = t.prototype;
      return (
        (n.hasMaskFor = function (t, n) {
          return this.$34 && t === this.$35 && n === this.$36;
        }),
        (n.setFrame = function (t) {
          var e = this.$2,
            n = t.displayWidth,
            r = t.displayHeight;
          ((n !== this.$35 || r !== this.$36) && this.$37(n, r),
            e.activeTexture(e.TEXTURE0),
            e.bindTexture(e.TEXTURE_2D, this.$17),
            e.texImage2D(e.TEXTURE_2D, 0, e.RGBA8, e.RGBA, e.UNSIGNED_BYTE, t));
        }),
        (n.setBlurStrength = function (t) {
          ((this.$19 = b(t)), this.$38());
        }),
        (n.setImageBlur = function (t) {
          ((this.$21 = t > 0 ? b(t) : null), (this.$22 = !1));
        }),
        (n.setBackgroundImage = function (t) {
          var e,
            n,
            r = t.columns,
            o = t.rows,
            a = t.tiles,
            i = this.$2;
          this.$22 = !1;
          var l = a[0],
            s = l.height,
            u = l.width,
            c =
              (e = (n = this.$20) == null ? void 0 : n.texture) != null
                ? e
                : k(i, i.LINEAR);
          (i.activeTexture(i.TEXTURE0),
            i.bindTexture(i.TEXTURE_2D, c),
            i.texImage2D(
              i.TEXTURE_2D,
              0,
              i.RGBA8,
              u * r,
              s * o,
              0,
              i.RGBA,
              i.UNSIGNED_BYTE,
              null,
            ),
            a.forEach(function (e, t) {
              i.texSubImage2D(
                i.TEXTURE_2D,
                0,
                (t % r) * u,
                Math.floor(t / r) * s,
                i.RGBA,
                i.UNSIGNED_BYTE,
                e,
              );
            }),
            I(i, c));
          var d = { height: s * o, texture: c, width: u * r };
          return ((this.$20 = d), this.$39(d));
        }),
        (n.$39 = function (t) {
          var e = h / Math.min(t.width, t.height);
          if (e >= 1) return null;
          try {
            return ((this.$20 = this.$40(t, e)), null);
          } catch (e) {
            return String(e);
          }
        }),
        (n.readModelInput = function (t, n) {
          var e = this.$2,
            r = this.$41(t.width, t.height),
            o = r.pixels,
            a = r.target,
            i = n > 0 ? this.$42() : this.$4;
          return (
            x(e, a),
            e.useProgram(i.program),
            $(e, 0, this.$17, i.uniform("u_frame")),
            e.uniform2f(i.uniform("u_inputSize"), t.width, t.height),
            e.uniform2f(i.uniform("u_contentOffset"), t.offsetX, t.offsetY),
            e.uniform2f(
              i.uniform("u_contentSize"),
              t.contentWidth,
              t.contentHeight,
            ),
            n > 0 && e.uniform1i(i.uniform("u_taps"), n),
            this.$43(),
            e.readPixels(0, 0, t.width, t.height, e.RGBA, e.UNSIGNED_BYTE, o),
            o
          );
        }),
        (n.prepareModelInputBox = function () {
          this.$42();
        }),
        (n.dropMask = function () {
          this.$34 = !1;
        }),
        (n.updateMask = function (t, n, o) {
          if (t.length !== n * o)
            throw r("err")(
              "video effects: " + t.length + " mask values for " + n + "x" + o,
            );
          var e = this.$2,
            a = this.$44();
          (e.activeTexture(e.TEXTURE0), e.bindTexture(e.TEXTURE_2D, this.$18));
          var i = this.$25;
          i != null && i[0] === n && i[1] === o
            ? e.texSubImage2D(e.TEXTURE_2D, 0, 0, 0, n, o, e.RED, e.FLOAT, t)
            : (e.texImage2D(
                e.TEXTURE_2D,
                0,
                e.R32F,
                n,
                o,
                0,
                e.RED,
                e.FLOAT,
                t,
              ),
              (this.$25 = [n, o]));
          var l = this.$6;
          (x(e, a),
            e.useProgram(l.program),
            $(e, 0, this.$18, l.uniform("u_personMask")),
            this.$43(),
            (this.$34 = !0),
            (this.$28 = !1),
            (this.$30 = null));
        }),
        (n.render = function () {
          if (this.$35 === 0 || this.$36 === 0)
            throw r("err")(
              "video effects: setFrame() must run before render()",
            );
          var e = this.$2,
            t = this.$20,
            n = t != null ? this.$45() : this.$44(),
            o = this.$46(n, t != null ? "image" : "blur"),
            a = t != null ? this.$47(t) : this.$48(n),
            i = t != null ? this.$12 : this.$11;
          (e.bindFramebuffer(e.FRAMEBUFFER, null),
            e.viewport(0, 0, this.$35, this.$36),
            e.useProgram(i.program),
            $(e, 0, this.$17, i.uniform("u_frame")),
            $(e, 1, n.texture, i.uniform("u_mask")),
            t != null
              ? ($(e, 2, a.texture, i.uniform("u_image")),
                e.uniform2f(i.uniform("u_imageScale"), a.scaleX, a.scaleY))
              : $(e, 2, a.texture, i.uniform("u_background")),
            $(e, 3, o.texture, i.uniform("u_maskBounds")),
            e.uniform2f(
              i.uniform("u_maskTexelSize"),
              1 / n.width,
              1 / n.height,
            ));
          var l = t != null ? c : u,
            s = l[0],
            d = l[1];
          (e.uniform2f(i.uniform("u_maskEdges"), s, d),
            e.uniform1f(i.uniform("u_rangeSharpness"), p),
            this.$43());
        }),
        (n.dispose = function () {
          var e = this.$2;
          (this.$49(),
            this.$50(),
            this.$38(),
            e.deleteTexture(this.$17),
            e.deleteTexture(this.$18));
          var t = this.$5;
          ((this.$5 = null), t != null && e.deleteProgram(t.program));
          for (var n of [
            this.$4,
            this.$6,
            this.$7,
            this.$8,
            this.$9,
            this.$10,
            this.$11,
            this.$12,
            this.$13,
            this.$14,
            this.$15,
            this.$16,
          ])
            e.deleteProgram(n.program);
          e.deleteVertexArray(this.$3);
        }),
        (n.$45 = function () {
          var e = this.$44(),
            t = this.$51(),
            n = t[0],
            r = t[1];
          return (
            this.$28 ||
              (this.$52(this.$7, e, n, d),
              this.$52(this.$8, n, r, m),
              (this.$28 = !0)),
            r
          );
        }),
        (n.$52 = function (t, n, r, o) {
          var e = this.$2;
          (x(e, r),
            e.useProgram(t.program),
            $(e, 0, n.texture, t.uniform("u_mask")),
            e.uniform2f(t.uniform("u_offset"), o / this.$35, o / this.$36),
            this.$43());
        }),
        (n.$47 = function (t) {
          var e = v(this.$35, this.$36, t.width, t.height),
            n = e[0],
            r = e[1],
            o = this.$21;
          if (o == null) return { scaleX: n, scaleY: r, texture: t.texture };
          var a = this.$53(o.scale),
            i = a[0];
          if (!this.$22) {
            var l = this.$2,
              s = this.$13;
            (x(l, i),
              l.useProgram(s.program),
              $(l, 0, t.texture, s.uniform("u_image")),
              l.uniform2f(s.uniform("u_imageScale"), n, r),
              this.$43(),
              this.$54(a, o),
              (this.$22 = !0));
          }
          return { scaleX: 1, scaleY: 1, texture: i.texture };
        }),
        (n.$48 = function (t) {
          var e = this.$2,
            n = this.$9,
            r = this.$55(),
            o = r[0];
          (x(e, o),
            e.useProgram(n.program),
            $(e, 0, this.$17, n.uniform("u_frame")),
            $(e, 1, t.texture, n.uniform("u_mask")),
            e.uniform2f(
              n.uniform("u_frameTexelSize"),
              1 / this.$35,
              1 / this.$36,
            ),
            e.uniform2f(n.uniform("u_maskEdges"), u[0], u[1]),
            this.$43());
          var a = this.$19.scale,
            i = r;
          if (a === "eighth" || a === "sixteenth") {
            var l = this.$56();
            (this.$57(o, l[0]), (i = l));
          }
          if (a === "sixteenth") {
            var s = this.$58();
            (this.$57(i[0], s[0]), (i = s));
          }
          return (
            this.$54(i, this.$19),
            { scaleX: 1, scaleY: 1, texture: i[0].texture }
          );
        }),
        (n.$57 = function (t, n) {
          var e = this.$2,
            r = this.$14;
          (x(e, n),
            e.useProgram(r.program),
            $(e, 0, t.texture, r.uniform("u_image")),
            this.$43());
        }),
        (n.$54 = function (t, n) {
          var e = t[0],
            r = t[1],
            o = n.rounds,
            a = n.taps,
            i = this.$2,
            l = this.$10;
          (i.useProgram(l.program),
            i.uniform1fv(l.uniform("u_offsets"), a.offsets),
            i.uniform1fv(l.uniform("u_weights"), a.weights));
          for (var s = 0; s < o; s++)
            (this.$59(r, e, 1 / e.width, 0), this.$59(e, r, 0, 1 / e.height));
        }),
        (n.$40 = function (t, n) {
          var e = this.$2,
            r = T(e, S(t.width, n), S(t.height, n), {
              format: e.RGBA,
              internal: e.RGBA8,
              type: e.UNSIGNED_BYTE,
            }),
            o = this.$14;
          return (
            x(e, r),
            e.useProgram(o.program),
            $(e, 0, t.texture, o.uniform("u_image")),
            this.$43(),
            e.deleteFramebuffer(r.framebuffer),
            I(e, r.texture),
            e.deleteTexture(t.texture),
            { height: r.height, texture: r.texture, width: r.width }
          );
        }),
        (n.$38 = function () {
          ((this.$22 = !1),
            this.$20 != null &&
              (this.$2.deleteTexture(this.$20.texture), (this.$20 = null)));
        }),
        (n.$59 = function (t, n, r, o) {
          var e = this.$2,
            a = this.$10;
          (x(e, t),
            $(e, 0, n.texture, a.uniform("u_source")),
            e.uniform2f(a.uniform("u_direction"), r, o),
            this.$43());
        }),
        (n.$43 = function () {
          var e = this.$2;
          (e.bindVertexArray(this.$3), e.drawArrays(e.TRIANGLES, 0, 3));
        }),
        (n.$37 = function (t, n) {
          (this.$49(),
            (this.$34 = !1),
            (this.$28 = !1),
            (this.$22 = !1),
            (this.$1.width = t),
            (this.$1.height = n),
            (this.$35 = t),
            (this.$36 = n));
        }),
        (n.$49 = function () {
          var e = this.$2;
          for (var t of [].concat(
            this.$26 != null ? [this.$26] : [],
            (n = this.$27) != null ? n : [],
            (r = this.$29) != null ? r : [],
            (o = this.$31) != null ? o : [],
            (a = this.$32) != null ? a : [],
            (i = this.$33) != null ? i : [],
          )) {
            var n, r, o, a, i;
            D(e, t);
          }
          ((this.$26 = null),
            (this.$27 = null),
            (this.$29 = null),
            (this.$30 = null),
            (this.$31 = null),
            (this.$32 = null),
            (this.$33 = null));
        }),
        (n.$42 = function () {
          var e = this.$5;
          return (
            e == null &&
              ((e = L(
                this.$2,
                o("WAWebVoipVideoEffectsShaders")
                  .MODEL_INPUT_BOX_FRAGMENT_SHADER,
              )),
              (this.$5 = e)),
            e
          );
        }),
        (n.$41 = function (t, n) {
          var e = this.$24;
          if (e != null && e.target.width === t && e.target.height === n)
            return e;
          this.$50();
          var r = this.$2,
            o = T(r, t, n, {
              format: r.RGBA,
              internal: r.RGBA8,
              type: r.UNSIGNED_BYTE,
            }),
            a = { pixels: new Uint8Array(t * n * 4), target: o };
          return ((this.$24 = a), a);
        }),
        (n.$50 = function () {
          var e = this.$24;
          ((this.$24 = null), e != null && D(this.$2, e.target));
        }),
        (n.$60 = function () {
          var e = this.$2;
          return { format: e.RED, internal: e.R8, type: e.UNSIGNED_BYTE };
        }),
        (n.$61 = function () {
          return babelHelpers.extends({}, this.$23, { format: this.$2.RGBA });
        }),
        (n.$62 = function (t, n, r) {
          var e = this.$2,
            o = T(e, t, n, r);
          try {
            return [o, T(e, t, n, r)];
          } catch (t) {
            throw (D(e, o), t);
          }
        }),
        (n.$44 = function () {
          if (this.$35 === 0 || this.$36 === 0)
            throw r("err")(
              "video effects: setFrame() must run before the mask is used",
            );
          var t = this.$26;
          return (
            t == null &&
              ((t = T(this.$2, S(this.$35, e), S(this.$36, e), this.$60())),
              (this.$26 = t)),
            t
          );
        }),
        (n.$46 = function (t, n) {
          var e = this.$63(t.width, t.height),
            r = e[0],
            o = e[1];
          if (this.$30 !== n) {
            var a = this.$2;
            (x(a, r),
              a.useProgram(this.$15.program),
              $(a, 0, t.texture, this.$15.uniform("u_mask")),
              a.uniform2f(
                this.$15.uniform("u_maskTexelSize"),
                1 / t.width,
                1 / t.height,
              ),
              a.uniform2f(this.$15.uniform("u_tileSize"), o.width, o.height),
              this.$43(),
              x(a, o),
              a.useProgram(this.$16.program),
              $(a, 0, r.texture, this.$16.uniform("u_boundsH")),
              a.uniform2f(
                this.$16.uniform("u_maskTexelSize"),
                1 / t.width,
                1 / t.height,
              ),
              a.uniform2f(this.$16.uniform("u_tileSize"), o.width, o.height),
              this.$43(),
              (this.$30 = n));
          }
          return o;
        }),
        (n.$63 = function (t, n) {
          var e = this.$29;
          if (e == null) {
            var r = this.$2,
              o = Math.max(1, Math.ceil(t / 4)),
              a = Math.max(1, Math.ceil(n / 4)),
              i = { format: r.RG, internal: r.RG8, type: r.UNSIGNED_BYTE },
              l = T(r, o, n, i, r.NEAREST);
            try {
              e = [l, T(r, o, a, i, r.NEAREST)];
            } catch (e) {
              throw (D(r, l), e);
            }
            this.$29 = e;
          }
          return e;
        }),
        (n.$51 = function () {
          var t = this.$27;
          return (
            t == null &&
              ((t = this.$62(S(this.$35, e), S(this.$36, e), this.$60())),
              (this.$27 = t)),
            t
          );
        }),
        (n.$55 = function () {
          var e = this.$31;
          return (
            e == null &&
              ((e = this.$62(S(this.$35, s), S(this.$36, s), this.$61())),
              (this.$31 = e)),
            e
          );
        }),
        (n.$56 = function () {
          var e = this.$32;
          if (e == null) {
            var t = S(this.$35, s),
              n = S(this.$36, s);
            ((e = this.$62(S(t, 0.5), S(n, 0.5), this.$61())), (this.$32 = e));
          }
          return e;
        }),
        (n.$58 = function () {
          var e = this.$33;
          if (e == null) {
            var t = S(S(this.$35, s), 0.5),
              n = S(S(this.$36, s), 0.5);
            ((e = this.$62(S(t, 0.5), S(n, 0.5), this.$61())), (this.$33 = e));
          }
          return e;
        }),
        (n.$53 = function (t) {
          return t === "sixteenth"
            ? this.$58()
            : t === "eighth"
              ? this.$56()
              : this.$55();
        }),
        t
      );
    })();
    function L(e, t) {
      var n = P(e.createProgram(), "program"),
        a = E(
          e,
          e.VERTEX_SHADER,
          o("WAWebVoipVideoEffectsShaders").FULLSCREEN_VERTEX_SHADER,
        ),
        i = E(e, e.FRAGMENT_SHADER, t);
      if (
        (e.attachShader(n, a),
        e.attachShader(n, i),
        e.linkProgram(n),
        e.deleteShader(a),
        e.deleteShader(i),
        e.getProgramParameter(n, e.LINK_STATUS) !== !0)
      ) {
        var l,
          s = (l = e.getProgramInfoLog(n)) != null ? l : "";
        throw (
          e.deleteProgram(n),
          r("err")("video effects: program link failed: " + s)
        );
      }
      var u = new Map();
      return {
        program: n,
        uniform: function (r) {
          var t = u.get(r);
          return (
            t === void 0 && ((t = e.getUniformLocation(n, r)), u.set(r, t)),
            t
          );
        },
      };
    }
    function E(e, t, n) {
      var o = P(e.createShader(t), "shader");
      if (
        (e.shaderSource(o, n),
        e.compileShader(o),
        e.getShaderParameter(o, e.COMPILE_STATUS) !== !0)
      ) {
        var a,
          i = (a = e.getShaderInfoLog(o)) != null ? a : "";
        throw (
          e.deleteShader(o),
          r("err")("video effects: shader compile failed: " + i)
        );
      }
      return o;
    }
    function k(e, t) {
      var n = P(e.createTexture(), "texture");
      return (
        e.activeTexture(e.TEXTURE0),
        e.bindTexture(e.TEXTURE_2D, n),
        e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MIN_FILTER, t),
        e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MAG_FILTER, t),
        e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_S, e.CLAMP_TO_EDGE),
        e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_T, e.CLAMP_TO_EDGE),
        n
      );
    }
    function I(e, t) {
      (e.activeTexture(e.TEXTURE0),
        e.bindTexture(e.TEXTURE_2D, t),
        e.generateMipmap(e.TEXTURE_2D),
        e.texParameteri(
          e.TEXTURE_2D,
          e.TEXTURE_MIN_FILTER,
          e.LINEAR_MIPMAP_LINEAR,
        ));
    }
    function T(e, t, n, o, a) {
      a === void 0 && (a = e.LINEAR);
      var i = k(e, a),
        l = e.createFramebuffer();
      if (l == null)
        throw (
          e.deleteTexture(i),
          r("err")("video effects: could not create framebuffer")
        );
      (e.texImage2D(
        e.TEXTURE_2D,
        0,
        o.internal,
        t,
        n,
        0,
        o.format,
        o.type,
        null,
      ),
        e.bindFramebuffer(e.FRAMEBUFFER, l),
        e.framebufferTexture2D(
          e.FRAMEBUFFER,
          e.COLOR_ATTACHMENT0,
          e.TEXTURE_2D,
          i,
          0,
        ));
      var s = { framebuffer: l, height: n, texture: i, width: t },
        u = e.checkFramebufferStatus(e.FRAMEBUFFER);
      if (u !== e.FRAMEBUFFER_COMPLETE)
        throw (
          D(e, s),
          r("err")("video effects: framebuffer incomplete: " + u)
        );
      return s;
    }
    function D(e, t) {
      (e.deleteFramebuffer(t.framebuffer), e.deleteTexture(t.texture));
    }
    function x(e, t) {
      (e.bindFramebuffer(e.FRAMEBUFFER, t.framebuffer),
        e.viewport(0, 0, t.width, t.height));
    }
    function $(e, t, n, r) {
      (e.activeTexture(e.TEXTURE0 + t),
        e.bindTexture(e.TEXTURE_2D, n),
        e.uniform1i(r, t));
    }
    function P(e, t) {
      if (e == null) throw r("err")("video effects: could not create " + t);
      return e;
    }
    ((l.computeGaussianTaps = y),
      (l.getBlurSettings = C),
      (l.coverScale = v),
      (l.scaledSize = S),
      (l.WAWebVoipVideoEffectsCompositor = R));
  },
  98,
);
