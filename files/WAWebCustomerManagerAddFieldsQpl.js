__d(
  "WAWebCustomerManagerAddFieldsQpl",
  [
    "WAWebCustomerManagerAccessDeniedError",
    "WAWebCustomerManagerQplAttempt",
    "WAWebGraphQLServerError",
    "qpl",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 3e4,
      s = 6e4;
    function u(e) {
      var t = d(e),
        n = o(
          "WAWebCustomerManagerQplAttempt",
        ).captureCustomerManagerQplTimestamp();
      if (t.size === 0 || n == null) return null;
      var a = o(
        "WAWebCustomerManagerQplAttempt",
      ).startCustomerManagerQplAttempt(
        r("qpl")._(450241234, "3845"),
        {
          action: "save",
          scope: t.has("profile") ? "server_ack" : "local_commit",
        },
        s,
        n,
      );
      return a == null ? null : c(a, t, n);
    }
    function c(t, n, r) {
      var o = !1,
        a = self.setTimeout(function () {
          t.end(m(n, "timeout"), void 0, r + e);
        }, e);
      function i(e, t) {
        n.get(e) === "pending" && n.set(e, t);
      }
      function l(e) {
        (self.clearTimeout(a), t.end(m(n, e)));
      }
      function s() {
        Array.from(n.values()).every(p) && l("unknown");
      }
      return {
        onFailed: function (n) {
          t.isActive() &&
            (o && i("notes", "failed"), l(f(n) ? "failure" : "unknown"));
        },
        onNoteWritten: function (n) {
          t.isActive() && (i("notes", n ? "committed" : "no_change"), s());
        },
        onProfileWritten: function () {
          ((o = !0),
            t.isActive() &&
              (i("profile", "committed"), i("lead", "committed"), s()));
        },
      };
    }
    function d(e) {
      var t = [
        ["profile", e.acquisitionSource != null || _(e.email) || _(e.address)],
        ["lead", e.leadStage != null],
        ["notes", _(e.note)],
      ];
      return new Map(
        t
          .filter(function (e) {
            var t = e[1];
            return t;
          })
          .map(function (e) {
            var t = e[0];
            return [t, "pending"];
          }),
      );
    }
    function m(e, t) {
      var n = Array.from(e.values()),
        r = n.includes("committed");
      return n.every(p)
        ? r
          ? "success"
          : "no_change"
        : r
          ? "partial"
          : n.includes("failed")
            ? "failure"
            : t;
    }
    function p(e) {
      return e === "committed" || e === "no_change";
    }
    function _(e) {
      return e != null && e.trim() !== "";
    }
    function f(e) {
      return (
        e instanceof o("WAWebGraphQLServerError").GraphQLServerError ||
        e instanceof
          o("WAWebCustomerManagerAccessDeniedError")
            .CustomerManagerAccessDeniedError
      );
    }
    l.observeCustomerManagerAddFields = u;
  },
  98,
);
