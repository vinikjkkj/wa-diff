__d(
  "WAWebGroupMuseMemberVmConnector",
  ["WALogger", "WAPromiseDelays", "WAWebGroupMuseMemberVmDial"],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = 3,
      c = [3e3, 6e3],
      d = 1e3,
      m = 4403,
      p = 4410,
      _ = new Map([
        [m, "not_admitted"],
        [p, "member_left"],
      ]),
      f = { kind: "outage" },
      g = { cause: "threw", kind: "failed" },
      h = { detail: "Group member dial failed", kind: "unavailable" },
      y = { detail: "Group member session was reset", kind: "unavailable" },
      C = (function () {
        function t(e) {
          var t = e.acceptLanguage,
            n = e.dial,
            r = e.now,
            a = e.requestTicket,
            i = e.wait;
          ((this.$1 = null),
            (this.$2 = null),
            (this.$4 = 0),
            (this.$5 = 0),
            (this.$6 = 0),
            (this.$7 = 0),
            (this.$9 = null),
            (this.$3 =
              n != null
                ? n
                : function (e, n) {
                    return o(
                      "WAWebGroupMuseMemberVmDial",
                    ).dialGroupMuseMemberVm(e, n, { acceptLanguage: t });
                  }),
            (this.$8 =
              r != null
                ? r
                : function () {
                    return self.performance.now();
                  }),
            (this.$10 = a),
            (this.$11 = i != null ? i : o("WAPromiseDelays").delayMs));
        }
        var n = t.prototype;
        return (
          (n.connect = function () {
            var e,
              t = this.$9;
            if (t != null)
              return Promise.resolve({ kind: "refused", refusal: t });
            var n = this.live();
            return n != null
              ? Promise.resolve({ connection: n, kind: "ready" })
              : (e = this.$1) != null
                ? e
                : this.$12();
          }),
          (n.live = function () {
            var e = this.$2;
            return e != null && this.$8() >= e.deadlineMs
              ? (this.$13(), null)
              : e;
          }),
          (n.remainingMs = function () {
            var e = this.live();
            return e == null ? null : e.deadlineMs - this.$8();
          }),
          (n.stop = function (n) {
            return (
              o("WALogger").LOG(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[group-muse-member] stopped: ",
                    "",
                  ])),
                n,
              ),
              (this.$9 = n),
              this.$13(),
              { kind: "refused", refusal: n }
            );
          }),
          (n.invalidate = function () {
            ((this.$5 += 1), (this.$1 = null), this.$13());
          }),
          (n.refusal = function () {
            return this.$9;
          }),
          (n.resetAttempt = function () {
            ((this.$4 = 0), this.$9 === "dials_failed" && (this.$9 = null));
          }),
          (n.$12 = function () {
            var e = this,
              t = this.$14(this.$5)
                .catch(function () {
                  return h;
                })
                .then(function (n) {
                  return (e.$1 === t && (e.$1 = null), n);
                });
            return ((this.$1 = t), t);
          }),
          (n.$14 = async function (t) {
            var e = this,
              n = this.$15();
            if ((n > 0 && (await this.$11(n)), t !== this.$5)) return y;
            var r = await this.$10().catch(function () {
              return f;
            });
            return t !== this.$5 || this.$9 != null
              ? this.$16(t)
              : (function (n) {
                  if (
                    ((typeof n == "object" && n !== null) ||
                      typeof n == "function") &&
                    n.kind === "ticket" &&
                    "ticket" in n
                  ) {
                    var r = n.ticket;
                    return e.$17(r, t);
                  }
                  if (
                    ((typeof n == "object" && n !== null) ||
                      typeof n == "function") &&
                    n.kind === "refused" &&
                    "refusal" in n
                  ) {
                    var o = n.refusal;
                    return e.stop(o);
                  }
                  if (
                    ((typeof n == "object" && n !== null) ||
                      typeof n == "function") &&
                    n.kind === "outage"
                  )
                    return e.$18("ticket_outage");
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      n,
                  );
                })(r);
          }),
          (n.$15 = function () {
            var e = c[this.$4 - 1];
            return e == null ? 0 : this.$7 + e - this.$8();
          }),
          (n.$17 = async function (t, n) {
            var e = this,
              r = this.$8(),
              o = { closeCode: null, connection: null, isClosed: !1 },
              a = await this.$3(t, function (t) {
                return e.$19(o, t);
              }).catch(function () {
                return g;
              });
            if (n !== this.$5 || this.$9 != null) return (v(a), this.$16(n));
            if (a.kind === "failed") return this.$20(a.closeCode, a.cause);
            if (o.isClosed) return this.$20(o.closeCode, "closed");
            this.$6 += 1;
            var i = {
              close: a.close,
              deadlineMs: r + t.sessionExpiresInSeconds() * d,
              id: this.$6,
              isOpen: a.isOpen,
              transport: a.transport,
            };
            return (
              (o.connection = i),
              (this.$2 = i),
              (this.$4 = 0),
              { connection: i, kind: "ready" }
            );
          }),
          (n.$16 = function (t) {
            var e = this.$9;
            return t !== this.$5 || e == null
              ? y
              : { kind: "refused", refusal: e };
          }),
          (n.$19 = function (t, n) {
            ((t.isClosed = !0), (t.closeCode = n));
            var e = t.connection;
            if (!(e == null || this.$2 !== e)) {
              this.$2 = null;
              var r = b(n);
              r != null && this.stop(r);
            }
          }),
          (n.$20 = function (t, n) {
            var e = b(t);
            return e == null ? this.$18(n) : this.stop(e);
          }),
          (n.$18 = function (t) {
            return (
              (this.$4 += 1),
              (this.$7 = this.$8()),
              o("WALogger").LOG(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "[group-muse-member] dial failed: ",
                    " ",
                    "/",
                    "",
                  ])),
                t,
                this.$4,
                u,
              ),
              this.$4 < u ? h : this.stop("dials_failed")
            );
          }),
          (n.$13 = function () {
            var e = this.$2;
            ((this.$2 = null), e == null || e.close());
          }),
          t
        );
      })();
    function b(e) {
      return e == null ? null : _.get(e);
    }
    function v(e) {
      e.kind === "ready" && e.close();
    }
    l.default = C;
  },
  98,
);
