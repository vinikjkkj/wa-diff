__d(
  "WAWebGlobalSearchPeopleSession",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAWebABProps",
    "WAWebContactProximityWeights",
    "WAWebGlobalSearchPeopleOrder",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = r("JSResourceForInteraction")(
        "WAWebContactProximityRanking",
      ).__setRef("WAWebGlobalSearchPeopleSession"),
      u = (function () {
        function e() {}
        var t = e.prototype;
        return (
          (t.prepare = function (t) {
            var e;
            if (
              (((e = this.$2) == null ? void 0 : e.query) !== t &&
                (this.$2 = null),
              t.trim() === "" && (this.$1 = null),
              !(
                !o("WAWebGlobalSearchPeopleOrder").isPeopleNameQuery(t) ||
                this.$1 != null
              ))
            ) {
              var n = o("WAWebABProps").getABPropConfigValue(
                  "web_global_search_people_proximity_enabled",
                ),
                r =
                  o("WAWebABProps").getABPropConfigValue(
                    "web_global_search_chats_proximity_enabled",
                  ) === !0,
                a = {
                  rankChats: r,
                  strategy: n ? 1 : 0,
                  ranks: null,
                  unavailable: !1,
                };
              if (((this.$1 = a), n || r)) return c(a);
            }
          }),
          (t.chatRanks = function (t) {
            var e = this.$1;
            return e != null &&
              e.rankChats &&
              o("WAWebGlobalSearchPeopleOrder").isPeopleNameQuery(t)
              ? e.ranks
              : null;
          }),
          (t.snapshot = function (t) {
            var e;
            if (
              !o("WAWebGlobalSearchPeopleOrder").isPeopleNameQuery(t) ||
              this.$1 == null
            )
              return null;
            if (((e = this.$2) == null ? void 0 : e.query) !== t) {
              var n = this.$1,
                r = n.ranks,
                a = n.strategy,
                i = n.unavailable;
              this.$2 = {
                query: t,
                strategy: a,
                ranks: a === 1 ? r : null,
                unavailable: a === 1 && i,
              };
            }
            return this.$2;
          }),
          e
        );
      })();
    async function c(t) {
      try {
        var n,
          r = (n = s.getModuleIfRequireable()) != null ? n : await s.load(),
          a = o("WAWebContactProximityWeights").getContactProximityWeights(),
          i = r.getCompleteContactProximityRanking({ weights: a }),
          l = Array.isArray(i) ? i : await i;
        if (l == null) {
          t.unavailable = !0;
          return;
        }
        t.ranks = new Map(
          l.map(function (e, t) {
            var n = e.accountLid;
            return [n, t];
          }),
        );
      } catch (n) {
        ((t.unavailable = !0),
          o("WALogger").WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[contact-proximity] Search ranks unavailable",
              ])),
          ));
      }
    }
    l.GlobalSearchPeopleSession = u;
  },
  98,
);
