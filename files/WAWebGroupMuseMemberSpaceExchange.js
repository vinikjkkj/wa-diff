__d(
  "WAWebGroupMuseMemberSpaceExchange",
  [
    "WAWebGroupMuseMemberAccess",
    "WAWebHatchJsonReaders",
    "WAWebHatchSpaceRoute",
    "WAWebHatchVmTransport",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        detail: "Group Muse member access is off",
        kind: "failure",
        reason: "NO_CHANNEL",
      },
      s = 401,
      u = 403,
      c = 429,
      d = [404, 410],
      m = 4 * 1024,
      p = 1e3,
      _ = 2147483647,
      f = /^\d+$/,
      g = new Map(),
      h = (function () {
        function e(e) {
          ((this.$2 = !1), (this.$3 = []), (this.$1 = e));
        }
        var t = e.prototype;
        return (
          (t.isWaiting = function () {
            return !this.$2 && this.$4();
          }),
          (t.ended = function () {
            var e = this,
              t = g.get(this.$1);
            return t == null || this.$2
              ? Promise.resolve()
              : new Promise(function (n) {
                  var r = function () {
                    ((e.$3 = e.$3.filter(function (e) {
                      return e !== r;
                    })),
                      t.offEnded(r),
                      n());
                  };
                  (e.$3.push(r), t.onEnded(r));
                });
          }),
          (t.answerWhileWaiting = function () {
            return this.$4()
              ? {
                  body: new Uint8Array(0),
                  headers: new Map(),
                  kind: "response",
                  statusCode: c,
                }
              : null;
          }),
          (t.startFrom = function (t) {
            var e = L(t);
            e != null && e > 0 && C(this.$1).waitFor(e);
          }),
          (t.open = function () {
            this.$2 = !1;
          }),
          (t.close = function () {
            ((this.$2 = !0),
              this.$3.forEach(function (e) {
                return e();
              }));
          }),
          (t.$4 = function () {
            var e, t;
            return (e =
              (t = g.get(this.$1)) == null ? void 0 : t.isWaiting()) != null
              ? e
              : !1;
          }),
          e
        );
      })(),
      y = (function () {
        function e(e) {
          ((this.$1 = []), (this.$3 = new Set()), (this.$2 = e));
        }
        var t = e.prototype;
        return (
          (t.isWaiting = function () {
            return this.$3.size > 0;
          }),
          (t.onEnded = function (t) {
            this.$1.push(t);
          }),
          (t.offEnded = function (t) {
            this.$1 = this.$1.filter(function (e) {
              return e !== t;
            });
          }),
          (t.waitFor = function (t) {
            var e = this,
              n = self.setTimeout(
                function () {
                  if ((e.$3.delete(n), !e.isWaiting())) {
                    e.$2();
                    var t = e.$1;
                    ((e.$1 = []),
                      t.forEach(function (e) {
                        return e();
                      }));
                  }
                },
                Math.min(t * p, _),
              );
            this.$3.add(n);
          }),
          e
        );
      })();
    function C(e) {
      var t = g.get(e);
      if (t != null) return t;
      var n = new y(function () {
        g.delete(e);
      });
      return (g.set(e, n), n);
    }
    function b(e, t, n, r) {
      var a = o("WAWebHatchVmTransport").serializeJarvisPath(
          o("WAWebHatchVmTransport").toGroupMemberPath(
            o("WAWebHatchVmTransport").JarvisPaths.SPACE_CVM(
              t,
              o("WAWebHatchSpaceRoute").HATCH_SPACE_BUNDLE_PATH,
            ),
          ),
        ),
        i = [a, a + "/actions"];
      return async function (t, a, l) {
        var s,
          u = l.body,
          c = l.timeoutMs,
          d = S(r);
        if (d != null) return d;
        var m =
          (s = n.answerWhileWaiting()) != null
            ? s
            : await v(e, n, r, { body: u, method: t, path: a, timeoutMs: c });
        n.startFrom(m);
        var p = E(
          m,
          e.refusal,
          i.includes(o("WAWebHatchVmTransport").serializeJarvisPath(a)),
        );
        return (p != null && r(p), m);
      };
    }
    async function v(e, t, n, r) {
      var o,
        a,
        i = await e.transport.send(r);
      if (!R(i)) return i;
      i.kind === "response" &&
        i.connectionID != null &&
        i.connectionID === e.connectionID() &&
        e.invalidate();
      var l =
        (o = (a = S(n)) != null ? a : t.answerWhileWaiting()) != null
          ? o
          : await e.transport.send(r);
      return (R(l) && n("failed"), l);
    }
    function S(t) {
      return o(
        "WAWebGroupMuseMemberAccess",
      ).isGroupMuseMemberAccessOpenWithoutExposure()
        ? null
        : (t("ended"), e);
    }
    function R(e) {
      return e.kind === "response" && e.statusCode === s;
    }
    function L(e) {
      var t;
      if (e.kind !== "response" || e.statusCode !== c) return null;
      var n = (t = e.headers.get("retry-after")) == null ? void 0 : t.trim();
      if (n == null || !f.test(n)) return null;
      var r = Number(n);
      return Number.isSafeInteger(r) ? r : null;
    }
    function E(e, t, n) {
      return e.kind === "rejected"
        ? k(t())
        : e.kind !== "response"
          ? null
          : e.statusCode === u
            ? I(T(e.body))
            : n && d.includes(e.statusCode)
              ? "ended"
              : null;
    }
    function k(e) {
      return e === "dials_failed" || e === null || e === void 0
        ? "failed"
        : e === "being_removed"
          ? "ended"
          : e === "gate_off" ||
              e === "member_left" ||
              e === "not_admitted" ||
              e === "not_enabled" ||
              e === "not_member"
            ? "not_member"
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    e,
                );
              })();
    }
    function I(e) {
      return e === "group_member_spaces_view_disabled"
        ? "feature_off"
        : e === "group_member_left"
          ? "not_member"
          : "ended";
    }
    function T(e) {
      if (e.length > m) return null;
      var t;
      try {
        t = JSON.parse(new TextDecoder().decode(e));
      } catch (e) {
        return null;
      }
      return o("WAWebHatchJsonReaders").readBool(t, "ok") === !1
        ? o("WAWebHatchJsonReaders").readString(
            o("WAWebHatchJsonReaders").readField(t, "error"),
            "code",
          )
        : null;
    }
    ((l.GroupMuseMemberSpaceWait = h),
      (l.createGroupMuseMemberSpaceExchange = b));
  },
  98,
);
