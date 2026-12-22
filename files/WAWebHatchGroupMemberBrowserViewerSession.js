__d(
  "WAWebHatchGroupMemberBrowserViewerSession",
  [
    "WALogger",
    "WAWebHatchBrowserControl",
    "WAWebHatchBrowserControlChrome",
    "WAWebHatchBrowserRFBChannel",
    "WAWebHatchBrowserRFBFilter",
    "WAWebHatchBrowserViewerStream",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c = 1e3,
      d = 0,
      m = 503,
      p = [500, 1e3, 2e3, 5e3, 1e4],
      _ = (function () {
        function t(e) {
          var t = e.api,
            n = e.control,
            o = e.isGateOpen,
            a = e.onChange,
            i = e.onControlEnded,
            l = e.taskID,
            s = e.viewer;
          ((this.$8 = null),
            (this.$9 = new (r("WAWebHatchBrowserRFBFilter"))()),
            (this.$10 = null),
            (this.$11 = null),
            (this.$12 = !1),
            (this.$13 = 0),
            (this.$14 = 0),
            (this.$15 = null),
            (this.$16 = !1),
            (this.$17 = !1),
            (this.$1 = t),
            (this.$2 = n),
            (this.$3 = o),
            (this.$4 = l),
            (this.$5 = s),
            (this.$6 = a),
            (this.$7 = i));
        }
        var n = t.prototype;
        return (
          (n.start = function () {
            var e = this;
            this.$17 ||
              this.$8 != null ||
              ((this.$8 = this.$2.subscribe(function () {
                return e.$18();
              })),
              this.$18());
          }),
          (n.getState = function () {
            var e = !this.$16,
              t = this.$12 && this.$15 == null;
            return {
              chrome: e
                ? f(t)
                : o("WAWebHatchBrowserControlChrome")
                    .HIDDEN_BROWSER_CONTROL_CHROME,
              failure: this.$15,
              isDriving: e,
              isLoading: e && !t && this.$15 == null,
            };
          }),
          (n.openChannel = function () {
            var e = this;
            this.$19();
            var t = new (r("WAWebHatchBrowserRFBChannel"))(
              function (n) {
                e.$11 === t && e.$20(n);
              },
              function () {
                e.$11 === t && e.$19();
              },
            );
            return (
              (this.$11 = t),
              (this.$13 = 0),
              this.$16 ||
                this.$17 ||
                this.$2.endControlIfGrantSessionGone() ||
                ((this.$9 = new (r("WAWebHatchBrowserRFBFilter"))()),
                this.$21(t)),
              t
            );
          }),
          (n.handleConnected = function (t) {
            this.$11 !== t ||
              this.$10 == null ||
              ((this.$12 = !0), (this.$13 = 0), this.$22());
          }),
          (n.handlePageFailure = function (t, n) {
            this.$11 === t &&
              (this.$19(), this.$23({ kind: "cannotOpen", detail: n }));
          }),
          (n.handleLoadFailure = function (t) {
            (this.$19(), this.$23({ kind: "cannotOpen", detail: t }));
          }),
          (n.returnControl = function () {
            this.$24();
          }),
          (n.close = function () {
            var e;
            this.$17 ||
              (this.$24(),
              (this.$17 = !0),
              (e = this.$8) == null || e.call(this),
              this.$19());
          }),
          (n.$21 = function (n) {
            var t = this;
            if (!this.$3()) {
              (o("WALogger").WARN(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "hatch-group-member-browser-viewer/gate-off",
                  ])),
              ),
                this.$24());
              return;
            }
            var a = new (r("WAWebHatchBrowserViewerStream"))(
              this.$1.connect,
              {
                present: function (n) {
                  return t.$1.present(n, t.$5());
                },
              },
              this.$4,
            );
            ((this.$10 = a),
              a.open({
                onClose: function (r) {
                  return t.$25(n, r);
                },
                onData: function (t) {
                  return n.received(t);
                },
                onOpen: function () {
                  return n.opened();
                },
              }),
              this.$22());
          }),
          (n.$18 = function () {
            if (!this.$16) {
              if (o("WAWebHatchBrowserControl").isDriving(this.$2.getState())) {
                this.$22();
                return;
              }
              ((this.$16 = !0), this.$19(), this.$22(), this.$7());
            }
          }),
          (n.$24 = function () {
            !this.$16 &&
              o("WAWebHatchBrowserControl").isDriving(this.$2.getState()) &&
              this.$2.releaseControl();
          }),
          (n.$20 = function (t) {
            var e = this.$10;
            if (e != null) {
              var n = this.$9.filter(t, this.getState().chrome.isInputEnabled);
              if (n.kind !== "forward") {
                this.$26(n);
                return;
              }
              e.write(n.bytes);
            }
          }),
          (n.$26 = function (t) {
            (o("WALogger").WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-group-member-browser-viewer/rfb-rejected kind=",
                  " type=",
                  "",
                ])),
              t.kind,
              t.messageType,
            ),
              this.$19(),
              this.$23({
                kind: "cannotOpen",
                detail: t.kind + " type=" + t.messageType,
              }));
          }),
          (n.$25 = function (t, n) {
            if (((this.$10 = null), (this.$12 = !1), n == null)) {
              (this.$24(), t.closed(c));
              return;
            }
            if (
              (o("WALogger").WARN(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
                    "hatch-group-member-browser-viewer/stream-closed error=",
                    "",
                  ])),
                n.kind,
              ),
              !this.$2.endControlIfGrantSessionGone())
            ) {
              if (n.kind === "controlHeldByOther") {
                this.$2.endWithoutRelease("heldByOther");
                return;
              }
              if (g(n, t)) {
                this.$27(t);
                return;
              }
              (this.$23(h(n)), t.failed());
            }
          }),
          (n.$27 = function (t) {
            var e = this,
              n = p[this.$13];
            if (n == null) {
              (this.$23({
                kind: "cannotOpen",
                detail: "unexpectedStatus(" + m + ")",
              }),
                t.failed());
              return;
            }
            (this.$13++,
              (this.$14 = self.setTimeout(function () {
                ((e.$14 = 0), e.$28(t));
              }, n)));
          }),
          (n.$28 = function (t) {
            var e = this;
            if (!(!this.$29(t) || this.$2.endControlIfGrantSessionGone())) {
              var n = this.$2.renewNow(function (n) {
                e.$29(t) && (n ? e.$21(t) : e.$27(t));
              });
              n || this.$27(t);
            }
          }),
          (n.$29 = function (t) {
            return (
              this.$11 === t &&
              this.$10 == null &&
              this.$15 == null &&
              !this.$16 &&
              !this.$17
            );
          }),
          (n.$23 = function (t) {
            this.$15 != null ||
              this.$16 ||
              ((this.$15 = t), this.$24(), this.$22());
          }),
          (n.$19 = function () {
            var e;
            (self.clearTimeout(this.$14),
              (this.$14 = 0),
              (e = this.$10) == null || e.close(),
              (this.$10 = null),
              (this.$12 = !1));
          }),
          (n.$22 = function () {
            this.$17 || this.$6(this.getState());
          }),
          t
        );
      })();
    function f(e) {
      return {
        action: "returnControl",
        isActionEnabled: !0,
        isInputEnabled: e,
        notice: null,
        offersStop: !1,
      };
    }
    function g(e, t) {
      return (
        e.kind === "unexpectedStatus" &&
        e.statusCode === m &&
        t.readyState === d
      );
    }
    function h(e) {
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "liveViewUnavailable"
        )
          return { kind: "unavailable" };
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "sessionUnavailable" &&
          "reason" in e
        ) {
          var t = e.reason;
          return {
            kind: "cannotOpen",
            detail: "sessionUnavailable(" + t + ")",
          };
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "unexpectedStatus" &&
          "statusCode" in e
        ) {
          var n = e.statusCode;
          return { kind: "cannotOpen", detail: "unexpectedStatus(" + n + ")" };
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          "kind" in e
        ) {
          var r = e.kind;
          return { kind: "cannotOpen", detail: r };
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(e);
    }
    l.default = _;
  },
  98,
);
