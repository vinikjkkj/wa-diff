__d(
  "WAWebVoipBackgroundImages",
  [
    "WALogger",
    "WAWebBackendApi",
    "WAWebGraphQLRemapLocale",
    "WAWebMiscGatingUtils",
    "WAWebNoop",
    "WAWebVoipBackgroundImageStore",
    "WAWebVoipBackgroundODS",
    "WAWebVoipBackgroundSceneTiles",
    "WAWebVoipColorBackground",
    "WAWebVoipCustomBackground",
    "WAWebVoipStockBackgroundPicture",
    "WAWebXControllerFetchUtils",
    "WAXWhatsAppWebGraphQLControllerRouteBuilder",
    "err",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c,
      d,
      m,
      p,
      _,
      f,
      g = "9147532101969384",
      h = 50,
      y = {
        manifest_capabilities: [
          "componentEvaluation",
          "composedMaterial",
          "renderPasses",
          "segmentation",
          "shaderCode",
          "supportedOrientations",
          "variadicMath",
          "visualShaders",
        ],
        supported_beta_sdk_versions: { max_version: 400, min_version: 0 },
        supported_sdk_versions: { max_version: 400, min_version: 0 },
        supported_texture_formats: ["UNCOMPRESSED"],
        texture_compression: "UNCOMPRESSED",
      },
      C = new Set(["951917220276272", "1171057737917759", "2294882047595227"]),
      b = new Set(["2363172637481984", "1145289839999199"]);
    function v(e) {
      return !C.has(e) && !b.has(e);
    }
    var S = 3600 * 1e3,
      R = 1e4,
      L = 15e3,
      E = [1e3, 4e3],
      k = new Set([403, 410]),
      I = 67324752,
      T = 33639248,
      D = 101010256,
      x = 0,
      $ = 8,
      P = 2,
      N = 32,
      M = 4096,
      w = null,
      A = null,
      F = !1,
      O = new Map(),
      B = new Map(),
      W = new Set(),
      q = new Set(),
      U = new Set();
    function V() {
      var e = Date.now(),
        t = self.performance.now(),
        n = w;
      if (n != null && H(e - n.atMs) && H(t - n.atMonotonicMs)) return n.list;
      o("WAWebVoipBackgroundODS").logBackgroundRequestStart("list");
      var r = xe("list", "backgrounds list", R, ae),
        a = { atMonotonicMs: t, atMs: e, list: r };
      return (
        (w = a),
        r.then(
          function (e) {
            A = e;
            var t = new Set(
              e.map(function (e) {
                var t = e.id;
                return t;
              }),
            );
            for (var n of O.keys()) t.has(n) || O.delete(n);
            for (var r of e) {
              var o = r.id;
              q.delete(o);
            }
          },
          function () {
            w === a && (w = null);
          },
        ),
        r
      );
    }
    function H(e) {
      return e >= 0 && e < S;
    }
    function G() {
      (F || ((F = !0), oe()), V().catch(r("WAWebNoop")));
    }
    function z() {
      return A;
    }
    function j(e) {
      if (o("WAWebVoipCustomBackground").isCustomBackgroundId(e)) return K(e);
      if (o("WAWebVoipColorBackground").isColorBackgroundId(e)) return Q(e);
      var t = O.get(e);
      if (t != null)
        return (
          t.then(function (t) {
            (ee(e),
              o("WAWebVoipBackgroundImageStore").keepStoredBackgroundImage(
                e,
                t,
              ));
          }, r("WAWebNoop")),
          t
        );
      var n = B.get(e),
        a =
          n != null
            ? n.then(function (t) {
                return (
                  o("WAWebVoipBackgroundImageStore").keepStoredBackgroundImage(
                    e,
                    t,
                  ),
                  t
                );
              })
            : le(e, { countsAsUse: !0 });
      return (
        O.set(e, a),
        a.then(
          function () {
            return ee(e);
          },
          function () {
            O.get(e) === a && O.delete(e);
          },
        ),
        a
      );
    }
    function K(e) {
      return o("WAWebVoipCustomBackground")
        .getCustomBackgroundImage(e)
        .then(function (t) {
          if (t == null)
            throw (
              W.add(e),
              r("err")("background " + e + " is no longer kept")
            );
          return (ee(e), t);
        });
    }
    function Q(e) {
      var t = o("WAWebVoipColorBackground").getBackgroundColor(e);
      return t == null
        ? (W.add(e),
          Promise.reject(
            r("err")("background " + e + " is not a color offered"),
          ))
        : o("WAWebVoipColorBackground")
            .getColorBackgroundImage(t)
            .then(function (t) {
              return (ee(e), t);
            });
    }
    function X(e) {
      if (o("WAWebVoipColorBackground").isColorBackgroundId(e)) return Q(e);
      var t = Y(e);
      if (t != null) return t;
      var n = le(e, { countsAsUse: !1 });
      B.set(e, n);
      var r = function () {
        B.get(e) === n && B.delete(e);
      };
      return (
        n.then(function () {
          (ee(e), r());
        }, r),
        n
      );
    }
    function Y(e) {
      var t;
      return (t = O.get(e)) != null ? t : B.get(e);
    }
    async function J(e) {
      var t = await ce(e, { countsAsUse: !1 });
      return (t != null && ee(e), t);
    }
    function Z(e) {
      U.add(e);
      var t = o("WAWebVoipCustomBackground").subscribeToCustomBackgroundRead(e);
      return function () {
        (U.delete(e), t());
      };
    }
    function ee(e) {
      U.forEach(function (t) {
        return t(e);
      });
    }
    function te(e) {
      return W.has(e) || q.has(e);
    }
    function ne() {
      ((w = null),
        (A = null),
        (F = !1),
        O.clear(),
        B.clear(),
        W.clear(),
        q.clear(),
        U.clear());
    }
    async function re() {
      var e = await o("WAWebBackendApi").frontendSendAndReceive(
        "getFullLocale",
        void 0,
      );
      return o("WAWebGraphQLRemapLocale").graphQLRemapLocale(
        e.replace("-", "_"),
        o("WAWebMiscGatingUtils").getGraphqlLocaleRemapping(),
      );
    }
    async function oe() {
      try {
        var t = await o(
          "WAWebVoipBackgroundImageStore",
        ).readStoredBackgroundList(await re());
        t != null &&
          A == null &&
          (A = t.filter(function (e) {
            var t = e.id;
            return v(t);
          }));
      } catch (t) {
        o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [effects] could not read the backgrounds kept on the device",
              ])),
          )
          .catching(r("getErrorSafe")(t));
      }
    }
    async function ae(e, t, n) {
      var a = await re(),
        i = await o("WAWebXControllerFetchUtils").fetchFromXController(
          r("WAXWhatsAppWebGraphQLControllerRouteBuilder")
            .buildUri({})
            .toString(),
          {
            method: "POST",
            additionalParams: {
              doc_id: g,
              locale: a,
              variables: JSON.stringify({
                device_capabilities: y,
                effect_categories: ["BACKGROUND"],
                page_size: h,
                product_surface: "VIDEO_CALLING",
                supported_compression_types: ["NONE", "ZIP"],
              }),
            },
            signal: e,
          },
        );
      if (!i.ok)
        throw (
          (n.failure = "http_error"),
          r("err")("background images: HTTP " + i.status)
        );
      t();
      var l = await i.text();
      n.failure = "invalid_response";
      var u = Ce(ie(l));
      if (u.length === 0) throw r("err")("background images: none offered");
      return (
        o("WALogger").LOG(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "voip: [effects] ",
              " background images offered",
            ])),
          u.length,
        ),
        o("WAWebVoipBackgroundImageStore").storeBackgroundList(a, u),
        u
      );
    }
    function ie(e) {
      return JSON.parse(e.replace(/^for\s*\(\s*;;\s*\)\s*;\s*/, ""));
    }
    async function le(e, t) {
      var n,
        a = t.countsAsUse;
      if (W.has(e)) throw r("err")("background " + e + " has no usable image");
      var i = await ce(e, { countsAsUse: a });
      if (i != null)
        return (
          o("WAWebVoipBackgroundODS").logBackgroundPackage("cache_hit"),
          i
        );
      o("WAWebVoipBackgroundODS").logBackgroundPackage("cache_miss");
      var l = V(),
        s = await de(e, l),
        c =
          (n = await o("WAWebVoipStockBackgroundPicture").tryStockPicture(s)) !=
          null
            ? n
            : await se(s, l);
      return (
        o("WALogger").LOG(
          u ||
            (u = babelHelpers.taggedTemplateLiteralLoose([
              "voip: [effects] background ",
              ": ",
              "",
              "",
            ])),
          e,
          ye(c),
          a ? "" : ", for its preview",
        ),
        o("WAWebVoipBackgroundImageStore").storeBackgroundImage(e, c, {
          countsAsUse: a,
        }),
        c
      );
    }
    async function se(e, t) {
      var n = e.id,
        a = e.packageUrl,
        i = await me(n, a);
      if (i == null) {
        pe(t);
        var l = await de(n, V()),
          s = l.packageUrl;
        if (((i = s !== a ? await me(n, s) : null), i == null))
          throw r("err")("background " + n + " package link refused");
        o("WAWebVoipBackgroundODS").logBackgroundPackage("link_recovered");
      }
      return ue(n, i);
    }
    async function ue(e, t) {
      var n;
      try {
        n = await fe(e, t);
      } catch (e) {
        throw (
          o("WAWebVoipBackgroundODS").logBackgroundPackage("extraction_failed"),
          e
        );
      }
      return (o("WAWebVoipBackgroundODS").logBackgroundPackage("extracted"), n);
    }
    async function ce(e, t) {
      var n = t.countsAsUse,
        r = await o("WAWebVoipBackgroundImageStore").readStoredBackgroundImage(
          e,
          { countsAsUse: n },
        );
      return (
        r != null &&
          o("WALogger").LOG(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [effects] background ",
                ": ",
                ", kept on the device",
                "",
              ])),
            e,
            ye(r),
            n ? "" : ", for its preview",
          ),
        r
      );
    }
    async function de(e, t) {
      var n = (await t).find(function (t) {
        return t.id === e;
      });
      if (n == null)
        throw (
          o("WAWebVoipBackgroundODS").logBackgroundPackage("not_offered"),
          q.add(e),
          r("err")("background " + e + " is not offered")
        );
      return n;
    }
    function me(e, t) {
      return (
        o("WAWebVoipBackgroundODS").logBackgroundRequestStart("package"),
        xe(
          "package",
          "background " + e + " package",
          L,
          async function (n, a, i) {
            var l = await self.fetch(t, { signal: n });
            if (k.has(l.status))
              return (
                o("WALogger").WARN(
                  d ||
                    (d = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: [effects] background ",
                      " package link refused: HTTP ",
                      "",
                    ])),
                  e,
                  l.status,
                ),
                null
              );
            if (!l.ok)
              throw ((i.failure = "http_error"), r("err")("HTTP " + l.status));
            return _e(l, a);
          },
        )
      );
    }
    function pe(e) {
      var t;
      ((t = w) == null ? void 0 : t.list) === e && (w = null);
    }
    async function _e(e, t) {
      t();
      var n = e.body;
      if (n == null) return e.arrayBuffer();
      var r = n.getReader(),
        o = [],
        a = async function () {
          var e = await r.read(),
            n = e.done,
            i = e.value;
          n || i == null || (o.push(i), t(), await a());
        };
      await a();
      var i = 0;
      for (var l of o) i += l.length;
      var s = new Uint8Array(i),
        u = 0;
      for (var c of o) (s.set(c, u), (u += c.length));
      return s.buffer;
    }
    async function fe(e, t) {
      if (!Ie(t))
        throw r("err")(
          "background " + e + " package is not a zip (" + t.byteLength + " B)",
        );
      var n,
        o = null;
      try {
        ((n = await be(t)), (o = n != null ? await ge(n) : null));
      } catch (t) {
        throw (
          W.add(e),
          r("err")(
            "background " +
              e +
              " package can't be unpacked: " +
              r("getErrorSafe")(t).message,
          )
        );
      }
      if (n == null)
        throw (
          W.add(e),
          r("err")(
            "background " + e + " package has no picture its scene lays out",
          )
        );
      if (o != null)
        throw (W.add(e), r("err")("background " + e + " image " + o));
      return n;
    }
    async function ge(e) {
      if (typeof createImageBitmap != "function") return null;
      var t = await Promise.allSettled(
          e.tiles.map(function (e) {
            return createImageBitmap(e);
          }),
        ),
        n = t.flatMap(function (e) {
          return e.status === "fulfilled" ? [e.value] : [];
        });
      try {
        for (var o of t)
          if (o.status === "rejected") throw r("getErrorSafe")(o.reason);
        var a = n[0],
          i = a.height,
          l = a.width;
        if (
          n.some(function (e) {
            return e.width !== l || e.height !== i;
          })
        )
          return "has tiles of different sizes";
        var s = l * e.columns,
          u = i * e.rows;
        return s > M || u > M
          ? "is too large (" + s + "x" + u + ")"
          : e.tiles.some(function (e, t) {
                return e.type !== "image/jpeg" && he(n[t]);
              })
            ? "has see-through parts"
            : null;
      } finally {
        for (var c of n) c.close();
      }
    }
    function he(e) {
      if (typeof OffscreenCanvas == "function") {
        var t = new OffscreenCanvas(N, N).getContext("2d");
        if (t != null) {
          t.drawImage(e, 0, 0, N, N);
          for (
            var n = t.getImageData(0, 0, N, N), r = n.data, o = 3;
            o < r.length;
            o += 4
          )
            if (r[o] < 255) return !0;
        }
      }
      return !1;
    }
    function ye(e) {
      var t,
        n,
        r = e.columns,
        o = e.rows,
        a = e.tiles,
        i = 0;
      for (var l of a) i += l.size;
      return (
        r +
        "x" +
        o +
        " tiles, " +
        i +
        " B " +
        ((t = (n = a[0]) == null ? void 0 : n.type) != null ? t : "")
      );
    }
    function Ce(e) {
      var t,
        n = (t = $e(e, "payload")) != null ? t : e,
        a = $e($e(n, "data"), "ar_effect_collection"),
        i = Array.isArray(a) ? a[0] : null,
        l = $e(i, "ar_effects"),
        s = $e(l, "nodes");
      if (!Array.isArray(s))
        throw r("err")("background images: unexpected response");
      $e($e(l, "page_info"), "has_next_page") === !0 &&
        o("WALogger").WARN(
          m ||
            (m = babelHelpers.taggedTemplateLiteralLoose([
              "voip: [effects] the server has more than the ",
              " effects asked for; the rest aren't offered",
            ])),
          h,
        );
      var u = [];
      for (var c of s) {
        var d,
          p,
          _,
          f = Pe(c, "id"),
          g = (d = Pe(c, "localized_name")) != null ? d : Pe(c, "name"),
          y = $e($e(c, "best_instance"), "packaged_file"),
          C = Pe(y, "uri");
        f == null ||
          g == null ||
          C == null ||
          !v(f) ||
          u.push({
            description:
              (p =
                (_ = Pe(c, "localized_description")) != null
                  ? _
                  : Pe(c, "description")) != null
                ? p
                : "",
            id: f,
            name: g,
            packageHash: Pe(y, "md5_hash"),
            packageUrl: C,
            thumbnailUrl: Pe($e(c, "thumbnail"), "uri"),
          });
      }
      return u;
    }
    async function be(e) {
      if (!Ie(e)) return null;
      var t = await ve(e, 0),
        n = t.images,
        r = t.scenes,
        a = await Promise.all(
          r.map(async function (e) {
            return {
              layout: o("WAWebVoipBackgroundSceneTiles").getSceneTileLayout(
                await Se(e),
              ),
              zip: e.zip,
            };
          }),
        ),
        i = a.find(function (e) {
          var t = e.layout;
          return t != null;
        });
      return (i == null ? void 0 : i.layout) == null
        ? null
        : Re(
            i.layout,
            n.filter(function (e) {
              var t = e.zip;
              return t === i.zip;
            }),
          );
    }
    async function ve(e, t) {
      var n,
        r,
        o = Te(e),
        a = {
          images: o
            .filter(function (e) {
              return ke(e.name) != null;
            })
            .map(function (t) {
              return { entry: t, zip: e };
            }),
          scenes: o
            .filter(function (e) {
              return Ee(e.name) === "main.json";
            })
            .map(function (t) {
              return { entry: t, zip: e };
            }),
        };
      if (t >= P) return a;
      var i = await Promise.all(
        o
          .filter(function (e) {
            return /\.(arfx|zip)$/i.test(e.name);
          })
          .map(async function (n) {
            var r = await De(e, n);
            return Ie(r) ? ve(r, t + 1) : { images: [], scenes: [] };
          }),
      );
      return {
        images: (n = a.images).concat.apply(
          n,
          i.map(function (e) {
            var t = e.images;
            return t;
          }),
        ),
        scenes: (r = a.scenes).concat.apply(
          r,
          i.map(function (e) {
            var t = e.scenes;
            return t;
          }),
        ),
      };
    }
    async function Se(e) {
      var t = e.entry,
        n = e.zip;
      try {
        return JSON.parse(new TextDecoder().decode(await De(n, t)));
      } catch (e) {
        return null;
      }
    }
    async function Re(e, t) {
      var n = await Promise.all(
        e.tiles.map(function (e) {
          var n = e.fileName,
            o = t.find(function (e) {
              var t = e.entry;
              return Ee(t.name) === n;
            });
          if (o == null) throw r("err")("tile " + n + " is missing");
          return Le(o);
        }),
      );
      return { columns: e.columns, rows: e.rows, tiles: n };
    }
    async function Le(e) {
      var t,
        n = e.entry,
        r = e.zip;
      return new Blob([await De(r, n)], {
        type: (t = ke(n.name)) != null ? t : "",
      });
    }
    function Ee(e) {
      return e.slice(e.lastIndexOf("/") + 1);
    }
    function ke(e) {
      var t,
        n =
          (t = /\.(png|jpe?g|webp)$/i.exec(e)) == null || (t = t[1]) == null
            ? void 0
            : t.toLowerCase();
      return n === "png"
        ? "image/png"
        : n === "jpg" || n === "jpeg"
          ? "image/jpeg"
          : n === "webp"
            ? "image/webp"
            : null;
    }
    function Ie(e) {
      return e.byteLength >= 4 && new DataView(e).getUint32(0, !0) === I;
    }
    function Te(e) {
      for (
        var t = new DataView(e), n = -1, r = e.byteLength - 22, o = r;
        o >= Math.max(0, r - 65535);
        o--
      )
        if (t.getUint32(o, !0) === D) {
          n = o;
          break;
        }
      if (n < 0) return [];
      for (
        var a = t.getUint16(n + 10, !0),
          i = t.getUint32(n + 16, !0),
          l = new TextDecoder(),
          s = [],
          u = 0;
        u < a && !(i + 46 > e.byteLength || t.getUint32(i, !0) !== T);
        u++
      ) {
        var c = t.getUint16(i + 28, !0),
          d = i + 46 + c + t.getUint16(i + 30, !0) + t.getUint16(i + 32, !0);
        if (d > e.byteLength) break;
        (s.push({
          compressedSize: t.getUint32(i + 20, !0),
          localOffset: t.getUint32(i + 42, !0),
          method: t.getUint16(i + 10, !0),
          name: l.decode(new Uint8Array(e, i + 46, c)),
          size: t.getUint32(i + 24, !0),
        }),
          (i = d));
      }
      return s;
    }
    async function De(e, t) {
      var n = new DataView(e),
        o = t.localOffset;
      if (o + 30 > e.byteLength || n.getUint32(o, !0) !== I)
        throw r("err")("zip entry " + t.name + ": no local header");
      var a = o + 30 + n.getUint16(o + 26, !0) + n.getUint16(o + 28, !0);
      if (a + t.compressedSize > e.byteLength)
        throw r("err")("zip entry " + t.name + ": truncated");
      var i = new Uint8Array(e, a, t.compressedSize);
      e: {
        if (t.method === x) return i.slice().buffer;
        if (t.method === $) {
          if (typeof DecompressionStream == "function") {
            var l = new DecompressionStream("deflate-raw"),
              s = l.writable.getWriter(),
              u = await Promise.all([
                s.write(i),
                s.close(),
                new Response(l.readable).arrayBuffer(),
              ]),
              c = u[2];
            return c;
          }
          throw r("err")("zip entry " + t.name + ": cannot inflate");
        }
        throw r("err")("zip entry " + t.name + ": method " + t.method);
      }
    }
    async function xe(e, t, n, a, i) {
      i === void 0 && (i = 1);
      var l = { failure: "request_error" },
        s = self.performance.now(),
        u = new AbortController(),
        c = self.setTimeout(function () {
          return u.abort();
        }, n),
        d = function () {
          (self.clearTimeout(c),
            (c = self.setTimeout(function () {
              return u.abort();
            }, n)));
        },
        m;
      try {
        m = await new Promise(function (e, t) {
          (u.signal.addEventListener("abort", function () {
            ((l.failure = "timeout"), t(r("err")("cancelled")));
          }),
            a(u.signal, d, l).then(e, t));
        });
      } catch (d) {
        self.clearTimeout(c);
        var g = Math.round(self.performance.now() - s),
          h = u.signal.aborted
            ? r("err")(t + ": nothing received for " + n + " ms")
            : r("getErrorSafe")(d),
          y = E[i - 1];
        if (
          (o("WAWebVoipBackgroundODS").logBackgroundRequestFailure(
            e,
            l.failure,
            y == null,
          ),
          y == null)
        )
          throw (
            o("WALogger").WARN(
              p ||
                (p = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [effects] ",
                  " failed after ",
                  " ms (attempt ",
                  ", giving up): ",
                  "",
                ])),
              t,
              g,
              i,
              h.message,
            ),
            h
          );
        return (
          o("WALogger").WARN(
            _ ||
              (_ = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [effects] ",
                " failed after ",
                " ms (attempt ",
                ", retrying in ",
                " ms): ",
                "",
              ])),
            t,
            g,
            i,
            y,
            h.message,
          ),
          await new Promise(function (e) {
            self.setTimeout(e, y);
          }),
          xe(e, t, n, a, i + 1)
        );
      }
      return (
        self.clearTimeout(c),
        o("WAWebVoipBackgroundODS").logBackgroundRequestResult(e, i, m == null),
        o("WALogger").LOG(
          f ||
            (f = babelHelpers.taggedTemplateLiteralLoose([
              "voip: [effects] ",
              " took ",
              " ms (attempt ",
              ")",
            ])),
          t,
          Math.round(self.performance.now() - s),
          i,
        ),
        m
      );
    }
    function $e(e, t) {
      return e != null && typeof e == "object" ? e[t] : void 0;
    }
    function Pe(e, t) {
      var n = $e(e, t);
      return typeof n == "string" && n !== "" ? n : null;
    }
    ((l.getBackgroundImages = V),
      (l.prefetchBackgroundImages = G),
      (l.peekBackgroundImages = z),
      (l.getBackgroundImage = j),
      (l.getBackgroundImageForPreview = X),
      (l.peekBackgroundImage = Y),
      (l.readStoredBackgroundImageForPreview = J),
      (l.subscribeToBackgroundImageReady = Z),
      (l.isBackgroundImageUnusable = te),
      (l.resetBackgroundImagesForTesting = ne),
      (l.parseBackgroundImageList = Ce),
      (l.extractBackgroundImage = be));
  },
  98,
);
