__d(
  "WAWebHatchGroupMemberBrowserWatch",
  [
    "WALogger",
    "WAWebHatchBrowserControl",
    "WAWebHatchGroupMemberBrowserWatchState",
    "WAWebHatchGroupMemberScreenshotScan",
    "WAWebHatchVisiblePageRun",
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
      g,
      h = Object.freeze({ kind: "noAnswer" }),
      y = (function () {
        function t(e) {
          var t = this;
          ((this.$1 = o(
            "WAWebHatchGroupMemberBrowserWatchState",
          ).INITIAL_GROUP_MEMBER_BROWSER_WATCH_STATE),
            (this.$3 = new Set()),
            (this.$5 = !1),
            (this.$6 = !1),
            (this.$7 = 0),
            (this.$8 = null),
            (this.$9 = !1),
            (this.$10 = 0),
            (this.$11 = null),
            (this.$12 = null),
            (this.$13 = null),
            (this.$14 = !1),
            (this.$15 = { apply: null }),
            (this.$2 = e),
            (this.$4 = new (r("WAWebHatchVisiblePageRun"))(
              function () {
                return t.$16();
              },
              function () {
                (t.$17(), t.$18());
              },
            )));
        }
        var n = t.prototype;
        return (
          (n.getState = function () {
            return this.$1;
          }),
          (n.subscribe = function (t) {
            var e = this;
            return (
              this.$3.add(t),
              function () {
                e.$3.delete(t);
              }
            );
          }),
          (n.start = function () {
            this.$4.start();
          }),
          (n.stop = function () {
            (this.$4.stop(), this.$18());
          }),
          (n.takeControl = function () {
            var t = this,
              n,
              r = this.$2.takeover;
            if (
              !(r == null || !this.$5 || this.$12 != null || this.$13 != null)
            ) {
              if (!this.$2.isGateOpen()) {
                (o("WALogger").WARN(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "hatch-browser-member/takeover-gate-off",
                    ])),
                ),
                  this.$19(
                    o("WAWebHatchGroupMemberBrowserWatchState")
                      .closeGroupMemberWatchGate,
                  ));
                return;
              }
              var a = null,
                i = r.createControl({
                  onRefusal: function (n) {
                    return t.$20(a, n);
                  },
                  onTaskPageGone: function () {
                    return t.$19(
                      o("WAWebHatchGroupMemberBrowserWatchState")
                        .applyGroupMemberGonePage,
                    );
                  },
                });
              if (((a = i), i == null)) {
                (o("WALogger").WARN(
                  s ||
                    (s = babelHelpers.taggedTemplateLiteralLoose([
                      "hatch-browser-member/takeover-gate-off",
                    ])),
                ),
                  this.$19(
                    o("WAWebHatchGroupMemberBrowserWatchState")
                      .closeGroupMemberWatchGate,
                  ));
                return;
              }
              (i.session.subscribe(function (e) {
                return t.$21(i, e);
              }),
                (this.$12 = i),
                (this.$11 = null),
                this.$19(
                  o("WAWebHatchGroupMemberBrowserWatchState")
                    .requestGroupMemberTakeover,
                ),
                ((n = this.$1.card) == null ? void 0 : n.isControlledByMe) ===
                !0
                  ? i.session.resumeControl(r.taskID)
                  : i.session.takeControl(r.taskID));
            }
          }),
          (n.endDriving = function (t) {
            t === this.$13 &&
              ((this.$13 = null),
              this.$19(
                o("WAWebHatchGroupMemberBrowserWatchState")
                  .endGroupMemberDriving,
              ),
              this.readNow());
          }),
          (n.readNow = function () {
            if (this.$5) {
              if (this.$8 == null) {
                this.$9 = !0;
                return;
              }
              (this.$22(), this.$23());
            }
          }),
          (n.screenshotNotDecoded = function () {
            var e = o(
                "WAWebHatchGroupMemberBrowserWatchState",
              ).groupMemberScreenshotNotDecoded(this.$1),
              t = e.readsWholeCard,
              n = e.state;
            return ((this.$1 = n), t);
          }),
          (n.$16 = function () {
            var e = this,
              t = this.$1,
              n = t.isSessionRefused,
              r = t.phase;
            if (!(this.$5 || r === "ended" || n)) {
              ((this.$5 = !0),
                (this.$15 = {
                  apply: function (n) {
                    return e.$19(function (e) {
                      return o(
                        "WAWebHatchGroupMemberBrowserWatchState",
                      ).applyGroupMemberLateScreenshotScan(e, n);
                    });
                  },
                }));
              var a = this.$7;
              ((this.$1 = o(
                "WAWebHatchGroupMemberBrowserWatchState",
              ).restartGroupMemberWatch(this.$1)),
                this.$24(),
                a === this.$7 &&
                  (this.$6 ? this.$23() : ((this.$6 = !0), this.$25())));
            }
          }),
          (n.$17 = function () {
            this.$5 &&
              ((this.$5 = !1),
              (this.$15.apply = null),
              (this.$9 = !1),
              this.$7++,
              this.$22());
          }),
          (n.$23 = function () {
            try {
              var e = this.$2.sessionRefusal();
              if (e != null) {
                (o("WALogger").WARN(
                  u ||
                    (u = babelHelpers.taggedTemplateLiteralLoose([
                      "hatch-browser-member/read-skipped refusal=",
                      "",
                    ])),
                  e,
                ),
                  this.$26(function (t) {
                    return o(
                      "WAWebHatchGroupMemberBrowserWatchState",
                    ).applyGroupMemberSessionRefusal(t, e);
                  }));
                return;
              }
            } catch (e) {
              this.$27(e);
              return;
            }
            this.$25();
          }),
          (n.$25 = function () {
            var e = this,
              t = this.$7;
            try {
              if (!this.$2.isGateOpen()) {
                (o("WALogger").WARN(
                  c ||
                    (c = babelHelpers.taggedTemplateLiteralLoose([
                      "hatch-browser-member/read-gate-off",
                    ])),
                ),
                  this.$26(
                    o("WAWebHatchGroupMemberBrowserWatchState")
                      .closeGroupMemberWatchGate,
                  ));
                return;
              }
              var n = ++this.$10;
              this.$2
                .readCard(
                  o(
                    "WAWebHatchGroupMemberBrowserWatchState",
                  ).groupMemberReadRevision(this.$1, this.$28()),
                )
                .catch(R)
                .then(function (r) {
                  t === e.$7 && e.$29(r, n);
                })
                .catch(function (n) {
                  (S(n), t === e.$7 && e.$30());
                });
            } catch (e) {
              this.$27(e);
            }
          }),
          (n.$27 = function (t) {
            (S(t), this.$30());
          }),
          (n.$30 = function () {
            (this.$22(),
              this.$26(function (e) {
                return o(
                  "WAWebHatchGroupMemberBrowserWatchState",
                ).applyGroupMemberCardRead(e, h);
              }));
          }),
          (n.$29 = function (t, n) {
            var e = t.kind === "noAnswer" ? this.$2.sessionRefusal() : null,
              r = this.$11,
              a = {
                isSentAfterConflict: r != null && n >= r,
                isTakeoverOut: this.$12 != null,
              };
            (this.$26(
              function (n) {
                return e == null
                  ? o(
                      "WAWebHatchGroupMemberBrowserWatchState",
                    ).applyGroupMemberCardRead(n, t, a)
                  : o(
                      "WAWebHatchGroupMemberBrowserWatchState",
                    ).applyGroupMemberSessionRefusal(n, e);
              },
              t.kind === "card" && t.screenshotScan != null,
            ),
              this.$31(t),
              a.isSentAfterConflict &&
                !o(
                  "WAWebHatchGroupMemberBrowserWatchState",
                ).isGroupMemberControlHeld(this.$1) &&
                (this.$11 = null),
              this.$32());
          }),
          (n.$31 = function (t) {
            var e = this,
              n = t.kind === "card" ? t.screenshotScan : null;
            n != null &&
              n
                .then(function (t) {
                  return (
                    e.$19(function (e) {
                      return o(
                        "WAWebHatchGroupMemberBrowserWatchState",
                      ).applyGroupMemberScreenshotScan(e, t);
                    }),
                    t.kind === "card" ? t.lateScreenshotScan : null
                  );
                })
                .then(v(this.$15))
                .catch(S);
          }),
          (n.$21 = function (t, n) {
            if (
              (t === this.$13 &&
                b(t, n) &&
                this.$19(
                  o("WAWebHatchGroupMemberBrowserWatchState")
                    .expireGroupMemberControl,
                ),
              !(t !== this.$12 || n.kind === "requesting"))
            ) {
              this.$12 = null;
              var e = o("WAWebHatchBrowserControl").isDriving(n);
              if (
                (e && ((this.$13 = t), (this.$14 = !1)),
                this.$19(function (t) {
                  return o(
                    "WAWebHatchGroupMemberBrowserWatchState",
                  ).endGroupMemberTakeover(t, e);
                }),
                e)
              ) {
                var r;
                (r = this.$2.takeover) == null || r.onDrive(t);
              }
            }
          }),
          (n.$20 = function (t, n) {
            var e = this;
            if (t !== this.$12 && t !== this.$13 && !C(n)) {
              o("WALogger").LOG(
                d ||
                  (d = babelHelpers.taggedTemplateLiteralLoose([
                    "hatch-browser-member/given-back-control-refusal refusal=",
                    "",
                  ])),
                n.kind,
              );
              return;
            }
            if (
              (this.$19(function (t) {
                return o(
                  "WAWebHatchGroupMemberBrowserWatchState",
                ).applyGroupMemberControlRefusal(t, n, e.$12 != null);
              }),
              o(
                "WAWebHatchGroupMemberBrowserWatchState",
              ).nextGroupMemberReadDelayMs(this.$1) == null)
            ) {
              this.$18();
              return;
            }
            n.kind === "controlConflict" &&
              ((this.$11 = this.$10 + 1), this.readNow());
          }),
          (n.$18 = function () {
            var e = this.$12;
            e != null &&
              ((this.$12 = null),
              e.session.close(),
              this.$19(function (e) {
                return o(
                  "WAWebHatchGroupMemberBrowserWatchState",
                ).endGroupMemberTakeover(e, !1);
              }));
          }),
          (n.$32 = function () {
            var e = this.$13,
              t = this.$1.card;
            e == null ||
              !o("WAWebHatchBrowserControl").isDriving(e.session.getState()) ||
              this.$1.phase !== "watching" ||
              t == null ||
              (t.isControlledByMe
                ? (this.$14 = !1)
                : !this.$14 &&
                  e.session.renewNow() &&
                  ((this.$14 = !0),
                  o("WALogger").LOG(
                    m ||
                      (m = babelHelpers.taggedTemplateLiteralLoose([
                        "hatch-browser-member/card-not-in-control-renew-now",
                      ])),
                  )));
          }),
          (n.$19 = function (t) {
            ((this.$1 = t(this.$1)),
              o(
                "WAWebHatchGroupMemberBrowserWatchState",
              ).nextGroupMemberReadDelayMs(this.$1) == null && this.$17(),
              this.$24());
          }),
          (n.$26 = function (t, n) {
            n === void 0 && (n = !1);
            var e = this.$7;
            if (((this.$1 = t(this.$1)), this.$24(), e === this.$7)) {
              var r = o(
                "WAWebHatchGroupMemberBrowserWatchState",
              ).nextGroupMemberReadDelayMs(this.$1);
              if (r == null) {
                (o("WALogger").LOG(
                  p ||
                    (p = babelHelpers.taggedTemplateLiteralLoose([
                      "hatch-browser-member/reads-stopped phase=",
                      "",
                    ])),
                  this.$1.phase,
                ),
                  this.$17(),
                  this.$18());
                return;
              }
              var a = this.$9;
              ((this.$9 = !1), this.$33(a ? 0 : r, n && !a));
            }
          }),
          (n.$33 = function (t, n) {
            var e = this;
            this.$8 = self.setTimeout(function () {
              ((e.$8 = null),
                n && e.$28()
                  ? e.$33(
                      o("WAWebHatchGroupMemberScreenshotScan").SCAN_TIMEOUT_MS,
                      !1,
                    )
                  : e.$23());
            }, t);
          }),
          (n.$28 = function () {
            try {
              var e, t;
              return (
                ((e = (t = this.$2).isScreenshotScanWaiting) == null
                  ? void 0
                  : e.call(t)) === !0
              );
            } catch (e) {
              return (S(e), !1);
            }
          }),
          (n.$22 = function () {
            this.$8 != null && (self.clearTimeout(this.$8), (this.$8 = null));
          }),
          (n.$24 = function () {
            var e = this.$1;
            for (var t of Array.from(this.$3))
              try {
                t(e);
              } catch (e) {
                o("WALogger")
                  .WARN(
                    _ ||
                      (_ = babelHelpers.taggedTemplateLiteralLoose([
                        "hatch-browser-member/listener-failed",
                      ])),
                  )
                  .catching(r("getErrorSafe")(e))
                  .sendLogs("hatch-browser-member-listener-failed");
              }
          }),
          t
        );
      })();
    function C(e) {
      return e.kind === "memberApiMissing" ||
        e.kind === "memberLeft" ||
        e.kind === "taskNotInGroup" ||
        e.kind === "watchDisabled"
        ? !0
        : e.kind === "controlConflict" ||
            e.kind === "forbidden" ||
            e.kind === "memberSessionRequired" ||
            e.kind === "unauthorized" ||
            e.kind === "unavailable"
          ? !1
          : (function () {
              throw Error(
                "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                  e.kind,
              );
            })();
    }
    function b(e, t) {
      return (
        t.kind === "expired" ||
        (t.kind === "notControllable" && e.isGrantSessionGone())
      );
    }
    function v(e) {
      return function (t) {
        t != null && (e.apply == null || e.apply(t));
      };
    }
    function S(e) {
      o("WALogger")
        .WARN(
          f ||
            (f = babelHelpers.taggedTemplateLiteralLoose([
              "hatch-browser-member/read-handling-failed",
            ])),
        )
        .catching(r("getErrorSafe")(e))
        .sendLogs("hatch-browser-member-read-handling-failed");
    }
    function R(e) {
      return (
        o("WALogger")
          .WARN(
            g ||
              (g = babelHelpers.taggedTemplateLiteralLoose([
                "hatch-browser-member/read-failed",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("hatch-browser-member-read-failed"),
        h
      );
    }
    l.default = y;
  },
  98,
);
