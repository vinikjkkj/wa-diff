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
            (this.$2 !== t && (this.$3 = void 0),
              (this.$2 = t),
              t.trim() === ""
                ? (this.$1 = null)
                : this.$1 != null
                  ? this.$1.session.prepare(t)
                  : this.$4 || this.$5());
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
          (n.$5 = async function () {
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
