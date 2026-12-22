__d(
  "WAWebHatchGroupMemberBrowserTaskClient",
  [
    "WALogger",
    "WATimeUtils",
    "WAWebHatchGroupMemberBrowserCard",
    "WAWebHatchGroupMemberBrowserReplies",
    "WAWebHatchGroupMemberBrowserRequests",
    "WAWebHatchGroupMemberScreenshotScan",
    "WAWebHatchVmTransport",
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
      p = 12582912,
      _ = 3,
      f = 1e3,
      g = 401,
      h = Object.freeze({ kind: "retry" }),
      y = Object.freeze({ kind: "notControllable" }),
      C = (function () {
        function t(e, t, n) {
          (t === void 0 && (t = {}),
            n === void 0 && (n = o("WATimeUtils").unixTimeMs),
            (this.$4 = null),
            (this.$5 = null),
            (this.$6 = { isAnswerPending: !1 }),
            (this.$1 = e),
            (this.$2 = t),
            (this.$3 = n));
        }
        var n = t.prototype;
        return (
          (n.getGrantConnectionID = function () {
            return this.$4;
          }),
          (n.getTakeoverID = function () {
            return this.$5;
          }),
          (n.isScreenshotScanWaiting = function () {
            return this.$6.isAnswerPending;
          }),
          (n.isGrantSessionGone = function () {
            var e = this.$4;
            return e != null && this.$1.connectionID() !== e;
          }),
          (n.present = async function (t, n) {
            var e = await this.$7("present", function (e) {
              return o(
                "WAWebHatchGroupMemberBrowserRequests",
              ).exchangeGroupMemberRequest(
                e,
                "POST",
                o("WAWebHatchGroupMemberBrowserRequests").groupMemberTaskPath(
                  t,
                  "present",
                ),
                o("WAWebHatchGroupMemberBrowserRequests").groupMemberViewerBody(
                  n,
                ),
              );
            });
            if (e == null) return "unavailable";
            var r = o(
              "WAWebHatchGroupMemberBrowserReplies",
            ).readGroupMemberPresentReply(t, e.reply);
            return (r === "presented" && (this.$4 = e.connectionID), r);
          }),
          (n.takeover = function (t, n) {
            return this.$8(
              t,
              o("WAWebHatchGroupMemberBrowserRequests").groupMemberViewerBody(
                n,
              ),
              _,
            );
          }),
          (n.heartbeat = async function (t) {
            var e = o(
                "WAWebHatchGroupMemberBrowserRequests",
              ).groupMemberHeartbeatBody(this.$5),
              n = await this.$7("heartbeat", function (n) {
                return o(
                  "WAWebHatchGroupMemberBrowserRequests",
                ).exchangeGroupMemberRequest(
                  n,
                  "POST",
                  o("WAWebHatchGroupMemberBrowserRequests").groupMemberTaskPath(
                    t,
                    "heartbeat",
                  ),
                  e,
                );
              });
            if (n == null) return y;
            var r = this.$9(t, n.reply, !0);
            return (r.kind === "granted" && (this.$4 = n.connectionID), r);
          }),
          (n.release = async function (t) {
            var e = await this.$7("release", function (e) {
              return o(
                "WAWebHatchGroupMemberBrowserRequests",
              ).readGroupMemberReply(function () {
                return e.browserTaskPost(t, "release", {});
              });
            });
            return o(
              "WAWebHatchGroupMemberBrowserReplies",
            ).isGroupMemberReleaseAccepted(e == null ? void 0 : e.reply);
          }),
          (n.readCard = async function (n, r) {
            var t = await this.$10(
                "GET",
                o(
                  "WAWebHatchVmTransport",
                ).JarvisPaths.GROUP_MEMBER_BROWSER_TASK_CARD(n, r),
                null,
                p,
              ),
              a = o(
                "WAWebHatchGroupMemberBrowserCard",
              ).readGroupMemberBrowserCard(n, t == null ? void 0 : t.reply);
            return (
              a.kind === "refused" &&
                (o("WALogger").WARN(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "hatch-browser-member/card-refused refusal=",
                      "",
                    ])),
                  a.refusal.kind,
                ),
                this.$11(a.refusal, t == null ? void 0 : t.connectionID)),
              o("WAWebHatchGroupMemberScreenshotScan").deferScreenshotScan(
                a,
                this.$6,
              )
            );
          }),
          (n.$8 = async function (t, n, r) {
            var e = await this.$10(
              "POST",
              o("WAWebHatchGroupMemberBrowserRequests").groupMemberTaskPath(
                t,
                "takeover",
              ),
              n,
            );
            if (e == null) return h;
            var a = e.connectionID,
              i = e.reply;
            if (
              r > 0 &&
              o(
                "WAWebHatchGroupMemberBrowserReplies",
              ).isTakeoverControlUnavailable(i)
            )
              return (
                o("WALogger").WARN(
                  s ||
                    (s = babelHelpers.taggedTemplateLiteralLoose([
                      "hatch-browser-task/member-takeover-control-unavailable resendsLeft=",
                      "",
                    ])),
                  r,
                ),
                await new Promise(function (e) {
                  return self.setTimeout(e, f);
                }),
                this.$8(t, n, r - 1)
              );
            if (
              (this.$12(i, "takeover", !1, a),
              o("WAWebHatchGroupMemberBrowserReplies").isTaskPageGone(i))
            ) {
              o("WALogger").WARN(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
                    "hatch-browser-task/member-task-page-gone",
                  ])),
              );
              try {
                var l, c;
                (l = (c = this.$2).onTaskPageGone) == null || l.call(c);
              } catch (e) {
                b(e);
              }
            }
            var d = this.$9(t, i, !1);
            return (d.kind === "granted" && (this.$4 = a), d);
          }),
          (n.$9 = function (t, n, r) {
            var e = o(
              "WAWebHatchGroupMemberBrowserReplies",
            ).readGroupMemberControlReply(t, n, this.$3(), r);
            if (e.kind === "granted") {
              var a = o(
                "WAWebHatchGroupMemberBrowserReplies",
              ).readGroupMemberTakeoverID(n);
              this.$5 = r ? (a != null ? a : this.$5) : a;
            }
            return e;
          }),
          (n.$7 = async function (t, n) {
            var e,
              r = (e = this.$4) != null ? e : this.$1.connectionID();
            if (r == null) return null;
            var o = await n(this.$1.pinnedApi(r));
            return o == null
              ? null
              : (o.statusCode === g && this.$13(r),
                this.$12(o, t, !0, r),
                { connectionID: r, reply: o });
          }),
          (n.$10 = async function (t, n, r, a) {
            var e = await o(
              "WAWebHatchGroupMemberBrowserRequests",
            ).exchangeGroupMemberAnswer(this.$1.api, t, n, r, a);
            return (e == null ? void 0 : e.reply.statusCode) !== g
              ? e
              : (this.$13(e == null ? void 0 : e.connectionID),
                o(
                  "WAWebHatchGroupMemberBrowserRequests",
                ).exchangeGroupMemberAnswer(this.$1.api, t, n, r, a));
          }),
          (n.$13 = function (t) {
            (o("WALogger").WARN(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-browser-task/member-unauthorized",
                ])),
            ),
              this.$14(t) && this.$1.invalidate());
          }),
          (n.$14 = function (t) {
            return t != null && t === this.$1.connectionID();
          }),
          (n.$12 = function (t, n, r, a) {
            var e = o(
              "WAWebHatchGroupMemberBrowserReplies",
            ).readGroupMemberBrowserRefusal(t);
            if (!(e == null || (r && e.kind === "unauthorized"))) {
              (o("WALogger").WARN(
                d ||
                  (d = babelHelpers.taggedTemplateLiteralLoose([
                    "hatch-browser-task/member-refused route=",
                    " refusal=",
                    "",
                  ])),
                n,
                e.kind,
              ),
                this.$11(e, a));
              try {
                var i, l;
                (i = (l = this.$2).onRefusal) == null || i.call(l, e);
              } catch (e) {
                b(e);
              }
            }
          }),
          (n.$11 = function (t, n) {
            (t.kind === "memberLeft" ||
              (t.kind === "unauthorized" && this.$14(n))) &&
              this.$1.invalidate();
          }),
          t
        );
      })();
    function b(e) {
      o("WALogger")
        .WARN(
          m ||
            (m = babelHelpers.taggedTemplateLiteralLoose([
              "hatch-browser-task/member-event-failed",
            ])),
        )
        .catching(r("getErrorSafe")(e))
        .sendLogs("hatch-browser-task-member-event-failed");
    }
    l.default = C;
  },
  98,
);
