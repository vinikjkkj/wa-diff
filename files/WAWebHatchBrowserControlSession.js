__d(
  "WAWebHatchBrowserControlSession",
  ["WALogger", "WAWebHatchBrowserControl", "getErrorSafe"],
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
      g,
      h = Object.freeze({ kind: "retry" }),
      y = (function () {
        function t(e, t, n, r) {
          ((this.$1 = { kind: "watching" }),
            (this.$5 = 0),
            (this.$6 = null),
            (this.$7 = !1),
            (this.$8 = 0),
            (this.$10 = 0),
            (this.$11 = !1),
            (this.$12 = !1),
            (this.$13 = !1),
            (this.$14 = new Set()),
            (this.$16 = new Map()),
            (this.$2 = e),
            (this.$3 = t),
            (this.$4 = n),
            (this.$9 = 0),
            (this.$15 = r));
        }
        var n = t.prototype;
        return (
          (n.getState = function () {
            return this.$1;
          }),
          (n.subscribe = function (t) {
            var e = this;
            return (
              this.$14.add(t),
              function () {
                e.$14.delete(t);
              }
            );
          }),
          (n.takeControl = function (t) {
            this.$17(t, !1);
          }),
          (n.resumeControl = function (t) {
            this.$17(t, !0);
          }),
          (n.renewNow = function (t) {
            var e = this.$1,
              n = this.$6;
            return e.kind !== "driving" || n == null || this.$8 === 0
              ? !1
              : (self.clearTimeout(this.$8),
                (this.$8 = 0),
                this.$18(e.lease, n, t).catch(v),
                !0);
          }),
          (n.releaseControl = function () {
            if (!this.endControlIfGrantSessionGone()) {
              var e = this.$6,
                t = o("WAWebHatchBrowserControl").isDriving(this.$1),
                n = this.$7 ? this.$5 : null;
              (this.$19(),
                e != null && this.$20(e, t, n),
                this.$21({ kind: "watching" }));
            }
          }),
          (n.close = function () {
            ((this.$12 = !0), this.releaseControl());
          }),
          (n.endWithoutRelease = function (t) {
            o("WAWebHatchBrowserControl").isDriving(this.$1) &&
              (this.$19(),
              this.$21(
                t === "expired"
                  ? { kind: "expired" }
                  : t === "heldByOther"
                    ? { kind: "heldByOther" }
                    : (function () {
                        throw Error(
                          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                            t,
                        );
                      })(),
              ));
          }),
          (n.endControlIfGrantSessionGone = function () {
            var t, n;
            return !o("WAWebHatchBrowserControl").isDriving(this.$1) ||
              ((t = (n = this.$2).isGrantSessionGone) == null
                ? void 0
                : t.call(n)) !== !0
              ? !1
              : (o("WALogger").WARN(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "hatch-browser-control/grant-session-gone",
                    ])),
                ),
                this.endWithoutRelease("expired"),
                !0);
          }),
          (n.$17 = function (t, n) {
            if (!(this.$12 || this.$6 != null)) {
              var e = this.$5;
              ((this.$6 = t),
                (this.$13 = n),
                this.$21({ kind: "requesting" }),
                this.$22(t, e));
            }
          }),
          (n.$22 = function (t, n) {
            var e = this;
            if (!(n !== this.$5 || this.$7)) {
              var r = this.$15;
              if (
                ((this.$11 = r != null ? !r.isSettled() : this.$10 > 0),
                this.$11)
              ) {
                r == null ||
                  r.whenSettled(function () {
                    return e.$22(t, n);
                  });
                return;
              }
              (this.$13 ? this.$23(t) : this.$24(t)).catch(v);
            }
          }),
          (n.$23 = async function (t) {
            var e = this.$5;
            this.$7 = !0;
            var n;
            try {
              n = await this.$2.heartbeat(t);
            } catch (e) {
              n = b(e);
            }
            if (e !== this.$5) {
              this.$25(e, t, n);
              return;
            }
            if (n.kind === "heldByOther" || n.kind === "notControllable") {
              (o("WALogger").WARN(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "hatch-browser-control/renewal-refused result=",
                    "",
                  ])),
                n.kind,
              ),
                (this.$13 = !1),
                await this.$24(t));
              return;
            }
            ((this.$7 = !1),
              n.kind === "granted" ? this.$26(n.lease, t) : this.$27(n));
          }),
          (n.$24 = async function (t) {
            var e = this.$5;
            this.$7 = !0;
            var n;
            try {
              n = await this.$2.takeover(t);
            } catch (e) {
              n = b(e);
            }
            if (e !== this.$5) {
              this.$25(e, t, n);
              return;
            }
            if (((this.$7 = !1), n.kind !== "granted")) {
              (o("WALogger").WARN(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
                    "hatch-browser-control/takeover-refused result=",
                    "",
                  ])),
                n.kind,
              ),
                this.$27(n));
              return;
            }
            (o("WALogger").LOG(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-browser-control/granted",
                ])),
            ),
              this.$26(n.lease, t));
          }),
          (n.$26 = function (t, n) {
            var e = this,
              r = t.expiresAtMs - this.$3();
            if (r <= 0) {
              this.$28();
              return;
            }
            this.$29();
            var o = ++this.$5;
            ((this.$9 = self.setTimeout(function () {
              o === e.$5 && e.$28();
            }, r)),
              this.$30(t, n),
              this.$21({ kind: "driving", lease: t }));
          }),
          (n.$30 = function (t, n) {
            var e = this,
              r = this.$5,
              a = o("WAWebHatchBrowserControl").heartbeatDelayMs(
                t.expiresAtMs - this.$3(),
              );
            this.$8 = self.setTimeout(function () {
              r === e.$5 && ((e.$8 = 0), e.$18(t, n).catch(v));
            }, a);
          }),
          (n.$18 = async function (t, n, r) {
            var e = this.$5;
            if (!(!this.$31(e, t) || this.endControlIfGrantSessionGone())) {
              var a;
              try {
                a = await this.$2.heartbeat(n);
              } catch (e) {
                a = b(e);
              }
              if (this.$31(e, t)) {
                e: {
                  var i = a;
                  if (
                    ((typeof i == "object" && i !== null) ||
                      typeof i == "function") &&
                    i.kind === "granted" &&
                    "lease" in i
                  ) {
                    var l = i.lease;
                    this.$26(l, n);
                    break e;
                  }
                  if (
                    ((typeof i == "object" && i !== null) ||
                      typeof i == "function") &&
                    i.kind === "retry"
                  ) {
                    (o("WALogger").WARN(
                      d ||
                        (d = babelHelpers.taggedTemplateLiteralLoose([
                          "hatch-browser-control/renewal-failed",
                        ])),
                    ),
                      this.$30(t, n));
                    break e;
                  }
                  if (
                    (((typeof i == "object" && i !== null) ||
                      typeof i == "function") &&
                      i.kind === "heldByOther") ||
                    (((typeof i == "object" && i !== null) ||
                      typeof i == "function") &&
                      i.kind === "notControllable")
                  ) {
                    (o("WALogger").WARN(
                      m ||
                        (m = babelHelpers.taggedTemplateLiteralLoose([
                          "hatch-browser-control/lost-on-renewal result=",
                          "",
                        ])),
                      a.kind,
                    ),
                      this.$27(a));
                    break e;
                  }
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      i,
                  );
                }
                r == null ||
                  r(
                    o("WAWebHatchBrowserControl").isDriving(this.$1) &&
                      a.kind === "granted",
                  );
              }
            }
          }),
          (n.$31 = function (t, n) {
            return t !== this.$5
              ? !1
              : this.$3() >= n.expiresAtMs
                ? (this.$28(), !1)
                : !0;
          }),
          (n.$28 = function () {
            (o("WALogger").WARN(
              p ||
                (p = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-browser-control/lease-expired",
                ])),
            ),
              this.$19(),
              this.$21({ kind: "expired" }));
          }),
          (n.$27 = function (t) {
            (this.$19(),
              this.$21(
                t.kind === "heldByOther"
                  ? { kind: "heldByOther" }
                  : t.kind === "notControllable"
                    ? { kind: "notControllable" }
                    : t.kind === "granted" || t.kind === "retry"
                      ? { kind: "watching" }
                      : (function () {
                          throw Error(
                            "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                              t.kind,
                          );
                        })(),
              ));
          }),
          (n.$20 = function (t, n, r) {
            var e = this.$15;
            r != null && e != null && !n
              ? this.$16.set(r, e.begin())
              : (n || r != null) && this.$32(t).catch(v);
          }),
          (n.$25 = function (t, n, r) {
            var e = this.$16.get(t);
            e != null &&
              (this.$16.delete(t),
              r.kind === "granted" || r.kind === "retry"
                ? this.$32(n).catch(v).finally(e)
                : e());
          }),
          (n.$32 = async function (t) {
            var e,
              n = (e = this.$15) == null ? void 0 : e.begin();
            this.$10++;
            var r = await this.$2.release(t).catch(function (e) {
              return (v(e), !1);
            });
            (r ||
              o("WALogger").WARN(
                _ ||
                  (_ = babelHelpers.taggedTemplateLiteralLoose([
                    "hatch-browser-control/release-failed",
                  ])),
              ),
              this.$10--,
              n == null || n());
            var a = this.$6;
            this.$15 == null && this.$11 && a != null && this.$22(a, this.$5);
          }),
          (n.$19 = function () {
            (this.$5++,
              (this.$6 = null),
              (this.$7 = !1),
              (this.$11 = !1),
              this.$29());
          }),
          (n.$29 = function () {
            (self.clearTimeout(this.$8),
              self.clearTimeout(this.$9),
              (this.$8 = 0),
              (this.$9 = 0));
          }),
          (n.$21 = function (t) {
            if (!o("WAWebHatchBrowserControl").isSameControlState(t, this.$1)) {
              this.$1 = t;
              for (var e of [this.$4].concat(Array.from(this.$14))) C(e, t);
            }
          }),
          t
        );
      })();
    function C(e, t) {
      try {
        e(t);
      } catch (e) {
        o("WALogger")
          .WARN(
            f ||
              (f = babelHelpers.taggedTemplateLiteralLoose([
                "hatch-browser-control/listener-failed",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("hatch-browser-control-listener-failed");
      }
    }
    function b(e) {
      return (v(e), h);
    }
    function v(e) {
      o("WALogger")
        .WARN(
          g ||
            (g = babelHelpers.taggedTemplateLiteralLoose([
              "hatch-browser-control/call-failed",
            ])),
        )
        .catching(r("getErrorSafe")(e))
        .sendLogs("hatch-browser-control-call-failed");
    }
    l.default = y;
  },
  98,
);
