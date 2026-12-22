__d(
  "WANoiseSocket",
  [
    "WACryptoDependencies",
    "WALogger",
    "WAPromiseQueue",
    "WASocketCloseReason",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = Promise.reject("UNINITIALIZED HANDSHAKE"),
      c = new Uint8Array(0);
    u.catch(function () {});
    var d = (function () {
      function t(t, n, r) {
        var a = this;
        ((this.$4 = []),
          (this.$5 = new (o("WAPromiseQueue").PromiseQueue)()),
          (this.$6 = new (o("WAPromiseQueue").PromiseQueue)()),
          (this.$7 = 0),
          (this.$8 = 0),
          (this.$9 = !1),
          (this.$10 = !1),
          (this.$16 = function (t) {
            return a.$10 || a.$1.closed
              ? (o("WALogger").LOG(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "NoiseSocket socket closed while encrypting frame",
                    ])),
                ),
                !1)
              : a.$1.sendFrame(t);
          }),
          (this.$13 = function (e) {
            var t = a.$7++;
            a.$5.enqueueHandlers(_(a.$2, t, void 0, e), a.$17);
          }),
          (this.$14 = function (e) {
            ((a.$9 = !0),
              a.$5.wait().then(function () {
                a.$9 = !1;
                var t = a.$12;
                t && t(e);
              }));
          }),
          (this.$17 = function (e) {
            a.$11 ? a.$11(e) : a.$4.push(e);
          }),
          (this.$1 = t),
          (this.$3 = n),
          (this.$2 = r),
          (t.onFrame = this.$13),
          (this.$1.onClose = this.$14),
          t.convertBufferedToFrames());
      }
      var n = t.prototype;
      return (
        (n.sendFrameAsync = async function (t) {
          var e = await this.sendFrame(t);
          return e;
        }),
        (n.sendFrame = function (t, n) {
          var e = this;
          if ((n === void 0 && (n = !1), this.$9 || this.$10))
            return Promise.resolve(!1);
          this.$1.throwIfClosed();
          var r = this.$8++;
          return n
            ? this.$6.enqueueHandlers(this.$15(r, t), function (t) {
                return t == null ? !1 : e.$16(t);
              })
            : this.$6.enqueueHandlers(p(this.$3, r, void 0, t), this.$16);
        }),
        (n.$15 = async function (t, n) {
          try {
            return await p(this.$3, t, void 0, n);
          } catch (e) {
            return (
              (this.$10 = !0),
              o("WALogger")
                .ERROR(
                  s ||
                    (s = babelHelpers.taggedTemplateLiteralLoose([
                      "[noise] Failed to prepare a socket-scoped frame",
                    ])),
                )
                .catching(r("getErrorSafe")(e)),
              this.close(
                o("WASocketCloseReason").CommsCloseReason.ConnectionAborted,
              ),
              null
            );
          }
        }),
        (n.setOnFrame = function (t) {
          this.$11 = t;
        }),
        (n.setOnClose = function (t) {
          this.$12 = t;
        }),
        (n.close = function (t) {
          this.$1.close(t);
        }),
        t
      );
    })();
    function m(e) {
      var t = new ArrayBuffer(12),
        n = new DataView(t);
      return (n.setUint32(8, e), new Uint8Array(t));
    }
    function p(e, t, n, r) {
      return o("WACryptoDependencies")
        .getCrypto()
        .subtle.encrypt(
          {
            name: "AES-GCM",
            iv: m(t),
            additionalData: n ? new Uint8Array(n) : c,
          },
          e,
          r,
        );
    }
    function _(e, t, n, r) {
      return o("WACryptoDependencies")
        .getCrypto()
        .subtle.decrypt(
          {
            name: "AES-GCM",
            iv: m(t),
            additionalData: n ? new Uint8Array(n) : c,
          },
          e,
          r,
        );
    }
    l.NoiseSocket = d;
  },
  98,
);
