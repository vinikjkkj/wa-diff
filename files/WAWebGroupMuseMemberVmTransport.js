__d(
  "WAWebGroupMuseMemberVmTransport",
  ["WAWebGroupMuseMemberVmConnector", "WAWebHatchVmTransport"],
  function (t, n, r, o, a, i, l) {
    var e = 403,
      s = "group_member_left",
      u = {
        detail: "Group member connection is closed",
        kind: "failure",
        reason: "NO_CHANNEL",
      },
      c = (function () {
        function e(e) {
          this.$1 = new (r("WAWebGroupMuseMemberVmConnector"))(e);
        }
        var t = e.prototype;
        return (
          (t.send = async function (t) {
            var e = this,
              n = await this.$1.connect();
            return (function (n) {
              if (
                ((typeof n == "object" && n !== null) ||
                  typeof n == "function") &&
                n.kind === "ready" &&
                "connection" in n
              ) {
                var r = n.connection;
                return e.$2(r, t);
              }
              if (
                ((typeof n == "object" && n !== null) ||
                  typeof n == "function") &&
                n.kind === "refused" &&
                "refusal" in n
              ) {
                var o = n.refusal;
                return { detail: o, kind: "rejected" };
              }
              if (
                ((typeof n == "object" && n !== null) ||
                  typeof n == "function") &&
                n.kind === "unavailable" &&
                "detail" in n
              ) {
                var a = n.detail;
                return { detail: a, kind: "failure", reason: "NO_CHANNEL" };
              }
              throw Error(
                "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                  n,
              );
            })(n);
          }),
          (t.openStream = function (t, n) {
            return d(this.$1.live(), t, n);
          }),
          (t.pinned = function (t) {
            var e = this;
            return {
              openStream: function (r, o) {
                return d(e.$3(t), r, o);
              },
              send: function (r) {
                var n = e.$3(t);
                return n == null ? Promise.resolve(u) : e.$2(n, r);
              },
            };
          }),
          (t.connectionID = function () {
            var e = this.$1.live();
            return e == null || (e.isOpen == null ? void 0 : e.isOpen()) === !1
              ? null
              : e.id;
          }),
          (t.remainingSessionMs = function () {
            return this.$1.remainingMs();
          }),
          (t.invalidate = function () {
            this.$1.invalidate();
          }),
          (t.refusal = function () {
            return this.$1.refusal();
          }),
          (t.resetAttempt = function () {
            this.$1.resetAttempt();
          }),
          (t.$2 = async function (t, n) {
            var e = await t.transport.send(
              babelHelpers.extends({}, n, {
                path: o("WAWebHatchVmTransport").toGroupMemberPath(n.path),
                service: "daemon",
              }),
            );
            return (
              m(e) && this.$1.stop("member_left"),
              e.kind === "response"
                ? babelHelpers.extends({}, e, { connectionID: t.id })
                : e
            );
          }),
          (t.$3 = function (t) {
            var e = this.$1.live();
            return (e == null ? void 0 : e.id) === t ? e : null;
          }),
          e
        );
      })();
    function d(e, t, n) {
      return e == null
        ? null
        : e.transport.openStream(
            babelHelpers.extends({}, t, {
              path: o("WAWebHatchVmTransport").toGroupMemberPath(t.path),
              service: "daemon",
            }),
            n,
          );
    }
    function m(t) {
      return t.kind === "response" && t.statusCode === e && p(t.body) === s;
    }
    function p(e) {
      var t;
      try {
        t = JSON.parse(new TextDecoder().decode(e));
      } catch (e) {
        return null;
      }
      var n = _(t) ? t.error : null,
        r = _(n) ? n.code : null;
      return typeof r == "string" ? r : null;
    }
    function _(e) {
      return e != null && typeof e == "object" && !Array.isArray(e);
    }
    l.default = c;
  },
  98,
);
