__d(
  "WAWebUnifiedSession",
  [
    "$InternalEnum",
    "WALogger",
    "WASmaxUnifiedSessionShareRPC",
    "WATimeUtils",
    "WAWebCommsUnifiedSessionId",
    "WAWebUnifiedSessionSocketManager",
    "cr:9137",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = 7 * o("WATimeUtils").DAY_MILLISECONDS,
      d = 3 * o("WATimeUtils").DAY_MILLISECONDS,
      m = n("$InternalEnum")({
        InitialRender: "initial-render",
        Foreground: "foreground",
        IdleTimeout: "idle-timeout",
      }),
      p = (function () {
        function t(e) {
          ((this.$1 = null),
            (this.$2 = 0),
            (this.$3 = !1),
            (this.$5 = new Set()),
            (this.$4 = e));
        }
        var r = t.prototype;
        return (
          (r.getSocketStreamChangeHandler = function () {
            var e = this;
            return function () {
              return e.$6();
            };
          }),
          (r.getSessionId = function () {
            return this.$1;
          }),
          (r.subscribe = function (t) {
            var e = this;
            return (
              this.$5.add(t),
              function () {
                e.$5.delete(t);
              }
            );
          }),
          (r.getSequence = function () {
            return ++this.$2;
          }),
          (r.clearSessionId = function () {
            ((this.$1 = null),
              o("WAWebCommsUnifiedSessionId").setCommsUnifiedSessionId(null));
          }),
          (r.generateSessionId = function (r) {
            try {
              var t = (_() + d) % c,
                a = this.$1;
              ((this.$1 = String(t)),
                (this.$3 = !1),
                (this.$2 = 0),
                o("WAWebCommsUnifiedSessionId").setCommsUnifiedSessionId(
                  this.$1,
                ),
                n("cr:9137") == null ||
                  n("cr:9137").syncUnifiedSessionIdToNative(this.$1),
                this.$7(),
                this.$8());
            } catch (t) {
              o("WALogger")
                .ERROR(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "[unified-session] Error generating session id: ",
                      "",
                    ])),
                  t,
                )
                .sendLogs("unified-session-generate-error");
            }
          }),
          (r.$8 = function () {
            Array.from(this.$5).forEach(function (e) {
              try {
                e();
              } catch (e) {
                o("WALogger")
                  .ERROR(
                    s ||
                      (s = babelHelpers.taggedTemplateLiteralLoose([
                        "[unified-session] session id listener failed: ",
                        "",
                      ])),
                    e,
                  )
                  .sendLogs("unified-session-listener-error");
              }
            });
          }),
          (r.$7 = async function () {
            if (this.$4.isConnected() !== !1) {
              var e = this.$1;
              if (e != null && !this.$3)
                try {
                  (await o("WASmaxUnifiedSessionShareRPC").sendShareRPC({
                    unifiedSessionId: e,
                  }),
                    (this.$3 = !0));
                } catch (e) {
                  o("WALogger")
                    .ERROR(
                      u ||
                        (u = babelHelpers.taggedTemplateLiteralLoose([
                          "[unified-session] failed to send session id: ",
                          "",
                        ])),
                      e,
                    )
                    .sendLogs("send-unified-session-id-failed");
                }
            }
          }),
          (r.$6 = function () {
            this.$4.isInitialized() && this.$4.isConnected() && this.$7();
          }),
          t
        );
      })();
    function _() {
      return Date.now() + o("WATimeUtils").getClockSkew();
    }
    var f = (function () {
      var e = new (o(
          "WAWebUnifiedSessionSocketManager",
        ).UnifiedSessionSocketManager)(),
        t = new p(e);
      return (
        e.init(t.getSocketStreamChangeHandler()),
        t.generateSessionId(m.InitialRender),
        t
      );
    })();
    ((l.UnifiedSessionGenReason = m), (l.UnifiedSessionManager = f));
  },
  98,
);
