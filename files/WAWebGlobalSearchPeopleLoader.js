__d(
  "WAWebGlobalSearchPeopleLoader",
  ["JSResourceForInteraction", "WALogger"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = r("JSResourceForInteraction")(
        "WAWebGlobalSearchPeopleRuntime",
      ).__setRef("WAWebGlobalSearchPeopleLoader"),
      u = (function () {
        function t() {
          ((this.$2 = ""), (this.$4 = !1));
        }
        var n = t.prototype;
        return (
          (n.prepare = function (t) {
            (this.$2 !== t &&
              ((this.$3 = void 0), (this.$6 = void 0), (this.$5 = null)),
              (this.$2 = t),
              t.trim() === ""
                ? (this.$1 = null)
                : this.$1 != null
                  ? this.$1.session.prepare(t)
                  : this.$4 || this.$7());
          }),
          (n.orderChats = function (t, n) {
            if (n !== this.$2) return t;
            if (this.$6 === void 0) {
              var e;
              ((this.$6 = this.$8(n)),
                (e = this.$6) != null && e.size && (this.$5 = {}));
            }
            var r = this.$6;
            return this.$1 == null || r == null || r.size === 0
              ? t
              : this.$1.runtime.orderChats(t, n, r);
          }),
          (n.chatOrder = function (t) {
            return t === this.$2 ? this.$5 : null;
          }),
          (n.snapshot = function (t) {
            if (this.$2 !== t) return null;
            if (this.$3 === void 0) {
              if (((this.$3 = null), this.$1 == null)) return null;
              var e = this.$1,
                n = e.runtime,
                r = e.session,
                o = r.snapshot(t);
              o != null && (this.$3 = { query: t, runtime: n, order: o });
            }
            return this.$3;
          }),
          (n.$8 = function (t) {
            var e = this.$1;
            return e == null ||
              typeof e.session.chatRanks != "function" ||
              typeof e.runtime.orderChats != "function"
              ? null
              : e.session.chatRanks(t);
          }),
          (n.$7 = async function () {
            this.$4 = !0;
            try {
              var t,
                n =
                  (t = s.getModuleIfRequireable()) != null ? t : await s.load();
              if (this.$2.trim() !== "") {
                var r = new n.GlobalSearchPeopleSession();
                ((this.$1 = { runtime: n, session: r }), r.prepare(this.$2));
              }
            } catch (t) {
              o("WALogger").WARN(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[contact-proximity] People runtime unavailable",
                  ])),
              );
            } finally {
              this.$4 = !1;
            }
          }),
          t
        );
      })();
    l.GlobalSearchPeopleLoader = u;
  },
  98,
);
