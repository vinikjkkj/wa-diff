__d(
  "WAWebHeifWebCodecs",
  ["WAWebHeifParser", "WAWebHeifParserTypes", "WAWebNoop", "err"],
  function (t, n, r, o, a, i, l) {
    var e = 15e3;
    function s() {
      var e = typeof VideoDecoder == "function" ? VideoDecoder : null;
      return (
        e != null &&
        typeof e.isConfigSupported == "function" &&
        typeof EncodedVideoChunk == "function"
      );
    }
    async function u(t, n) {
      if (!s() || t.size > o("WAWebHeifParserTypes").MAX_FILE_BYTES)
        return null;
      if (n.aborted) throw r("err")("HEIF WebCodecs decode cancelled");
      var a = {
          cancelled: !1,
          decoder: null,
          canvas: null,
          restartTimeout: r("WAWebNoop"),
        },
        i,
        l = r("WAWebNoop"),
        u = new Promise(function (t, n) {
          ((a.restartTimeout = function () {
            (self.clearTimeout(i),
              (i = self.setTimeout(function () {
                (S(a), n(r("err")("HEIF WebCodecs decode timed out")));
              }, e)));
          }),
            (l = function () {
              (S(a), n(r("err")("HEIF WebCodecs decode cancelled")));
            }));
        });
      (n.addEventListener("abort", l), a.restartTimeout());
      try {
        return await Promise.race([c(t, a), u]);
      } finally {
        (n.removeEventListener("abort", l), self.clearTimeout(i), S(a));
      }
    }
    async function c(e, t) {
      var n = new Uint8Array(await e.arrayBuffer());
      v(t);
      var a = o("WAWebHeifParser").parseHeif(n);
      if (!(await m(a.tiles, t))) return null;
      t.restartTimeout();
      var i = f(a);
      t.canvas = i;
      try {
        var l = i.getContext("2d");
        if (l == null) throw r("err")("HEIF WebCodecs canvas unavailable");
        return (
          g(l, i, a),
          await a.tiles.reduce(function (e, r, o) {
            return e.then(function () {
              return h(n, a, o, l, t);
            });
          }, Promise.resolve()),
          v(t),
          await d(i, t)
        );
      } finally {
        ((i.width = 0), (i.height = 0), (t.canvas = null));
      }
    }
    async function d(e, t) {
      if (typeof OffscreenCanvas == "function" && e instanceof OffscreenCanvas)
        return e.transferToImageBitmap();
      var n = await createImageBitmap(e);
      if (t.cancelled)
        throw (n.close(), r("err")("HEIF WebCodecs decode cancelled"));
      return n;
    }
    function m(e, t) {
      var n = new Map();
      for (var r of e) {
        var o = _(r);
        n.set(p(o), o);
      }
      return Array.from(n.values()).reduce(function (e, n) {
        return e.then(async function (e) {
          if ((v(t), !e)) return !1;
          var r = VideoDecoder,
            o = await r.isConfigSupported(n);
          return (v(t), o.supported);
        });
      }, Promise.resolve(!0));
    }
    function p(e) {
      var t;
      return JSON.stringify([
        e.codec,
        e.codedWidth,
        e.codedHeight,
        (t = e.colorSpace) != null ? t : null,
        e.description.byteOffset,
        e.description.byteLength,
      ]);
    }
    function _(e) {
      return {
        codec: e.codec,
        colorSpace: e.colorSpace,
        description: e.description,
        codedWidth: e.width,
        codedHeight: e.height,
        hardwareAcceleration: "no-preference",
      };
    }
    function f(e) {
      var t = e.rotation % 2 !== 0,
        n = t ? e.height : e.width,
        o = t ? e.width : e.height;
      if (typeof OffscreenCanvas == "function")
        return new OffscreenCanvas(n, o);
      if (typeof document != "object")
        throw r("err")("HEIF WebCodecs canvas unavailable");
      var a = document.createElement("canvas");
      return ((a.width = n), (a.height = o), a);
    }
    function g(e, t, n) {
      (e.translate(t.width / 2, t.height / 2),
        e.scale(n.mirror === 1 ? -1 : 1, n.mirror === 0 ? -1 : 1),
        e.rotate((-n.rotation * Math.PI) / 2),
        e.translate(-n.width / 2, -n.height / 2));
    }
    async function h(e, t, n, r, o) {
      (v(o), await C(e, t, n, r, o), o.restartTimeout(), await y());
    }
    function y() {
      var e = typeof scheduler == "object" ? scheduler : null;
      return typeof (e == null ? void 0 : e.yield) == "function"
        ? e.yield()
        : new Promise(function (e) {
            return self.setTimeout(e, 0);
          });
    }
    async function C(e, t, n, a, i) {
      var l = t.tiles[n],
        s = 0,
        u,
        c = !0,
        d = VideoDecoder,
        m = EncodedVideoChunk,
        p = new d({
          error: function () {
            u = r("err")("HEIF WebCodecs tile decode failed");
          },
          output: function (o) {
            try {
              if (!c || i.cancelled) return;
              (s++, b(a, o, t, l, n, s));
            } catch (e) {
              u = r("err")("HEIF WebCodecs invalid frame output");
            } finally {
              o.close();
            }
          },
        });
      i.decoder = p;
      try {
        (p.configure(_(l)),
          p.decode(
            new m({
              type: "key",
              timestamp: n,
              data: o("WAWebHeifParser").readHeifTileData(e, l),
            }),
          ));
        try {
          await p.flush();
        } catch (e) {
          throw u != null ? u : e;
        }
        if ((v(i), u != null)) throw u;
        if (s !== 1) throw r("err")("HEIF WebCodecs missing frame output");
      } finally {
        ((c = !1), R(p), (i.decoder = null));
      }
    }
    function b(e, t, n, o, a, i) {
      if (i !== 1 || t.displayWidth !== o.width || t.displayHeight !== o.height)
        throw r("err")("HEIF WebCodecs unexpected frame dimensions");
      e.drawImage(
        t,
        (a % n.columns) * o.width,
        Math.floor(a / n.columns) * o.height,
      );
    }
    function v(e) {
      if (e.cancelled) throw r("err")("HEIF WebCodecs decode cancelled");
    }
    function S(e) {
      ((e.cancelled = !0),
        R(e.decoder),
        (e.decoder = null),
        e.canvas != null &&
          ((e.canvas.width = 0), (e.canvas.height = 0), (e.canvas = null)));
    }
    function R(e) {
      e != null && e.state !== "closed" && e.close();
    }
    ((l.isHeifWebCodecsAvailable = s), (l.decodeHeifWebCodecs = u));
  },
  98,
);
