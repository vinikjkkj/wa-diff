__d(
  "WAWebNewsletterAdminProfileHydration",
  [
    "Promise",
    "WAJids",
    "WALogger",
    "WAWebMsgCollection",
    "WAWebNewsletterAdminProfileReplacementForMsg",
    "WAWebNewsletterAdminProfileReplacements",
    "WAWebNewsletterAdminProfileResolver",
    "WAWebNewsletterAdminProfileStore",
    "WAWebNewsletterGatingUtils",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u, c;
    function d() {
      var e;
      function t() {
        var t = e;
        ((e = null), t == null || t());
      }
      return {
        start: function () {
          if (
            !(
              e != null ||
              !o(
                "WAWebNewsletterGatingUtils",
              ).isNewsletterAdminProfilesIdOnlyResolutionEnabled()
            )
          ) {
            e = m();
            try {
              p(o("WAWebMsgCollection").MsgCollection.getModelsArray());
            } catch (e) {
              throw (t(), e);
            }
          }
        },
        stop: t,
      };
    }
    function m() {
      var t = [];
      function a(a) {
        o(
          "WAWebNewsletterAdminProfileReplacementForMsg",
        ).getNewsletterAdminProfileSnapshotId(a) != null &&
          (t.push(a),
          t.length === 1 &&
            (c || (c = n("Promise")))
              .resolve()
              .then(i)
              .catch(function (t) {
                o("WALogger")
                  .WARN(
                    e ||
                      (e = babelHelpers.taggedTemplateLiteralLoose([
                        "[newsletter][admin-profiles] live message hydration failed",
                      ])),
                  )
                  .catching(r("getErrorSafe")(t))
                  .sendLogs("newsletter-admin-profiles-live-hydration-failed");
              }));
      }
      function i() {
        var e = t;
        ((t = []), e.length > 0 && p(e));
      }
      var l = o(
        "WAWebNewsletterAdminProfileResolver",
      ).subscribeToResolvedNewsletterAdminProfiles(function (e, t) {
        return _(e, t);
      });
      return (
        o("WAWebMsgCollection").MsgCollection.on("add", a),
        function () {
          (o("WAWebMsgCollection").MsgCollection.off("add", a), l(), (t = []));
        }
      );
    }
    function p(e) {
      if (
        o(
          "WAWebNewsletterGatingUtils",
        ).isNewsletterAdminProfilesIdOnlyResolutionEnabled()
      ) {
        var t = new Map(),
          n = new Map();
        (e.forEach(function (e) {
          var r,
            a = o(
              "WAWebNewsletterAdminProfileReplacementForMsg",
            ).getNewsletterAdminProfileSnapshotId(e);
          if (a != null) {
            var i = g(e),
              l = o(
                "WAWebNewsletterAdminProfileReplacements",
              ).getNewsletterAdminProfileReplacement(i, a);
            if (l != null) {
              e.set({ newsletterAdminProfileReplacement: l });
              return;
            }
            if (e.newsletterAdminProfile != null) {
              var s,
                u = (s = n.get(i)) != null ? s : new Set();
              (u.add(a), n.set(i, u));
              return;
            }
            var c = f(e);
            if (c != null) {
              var d = o(
                "WAWebNewsletterAdminProfileResolver",
              ).getCachedNewsletterAdminProfile(i, c);
              if (d != null) {
                h(e, d);
                return;
              }
              var m = (r = t.get(i)) != null ? r : new Set();
              (m.add(c), t.set(i, m));
            }
          }
        }),
          n.forEach(function (e, t) {
            o("WAWebNewsletterAdminProfileStore")
              .getStoredNewsletterAdminProfileReplacements(t, Array.from(e))
              .then(function (e) {
                e.forEach(function (e) {
                  return o(
                    "WAWebNewsletterAdminProfileReplacements",
                  ).applyStoredNewsletterAdminProfileReplacement(t, e);
                });
              })
              .catch(function (e) {
                o("WALogger")
                  .WARN(
                    s ||
                      (s = babelHelpers.taggedTemplateLiteralLoose([
                        "[newsletter][admin-profiles] reading embedded profile replacements failed",
                      ])),
                  )
                  .catching(r("getErrorSafe")(e))
                  .sendLogs(
                    "newsletter-admin-profile-replacements-read-failed",
                  );
              });
          }),
          t.forEach(function (e, t) {
            o("WAWebNewsletterAdminProfileResolver")
              .requestNewsletterAdminProfiles(t, Array.from(e))
              .catch(function (e) {
                o("WALogger")
                  .WARN(
                    u ||
                      (u = babelHelpers.taggedTemplateLiteralLoose([
                        "[newsletter][admin-profiles] requesting admin profiles threw",
                      ])),
                  )
                  .catching(r("getErrorSafe")(e))
                  .sendLogs("newsletter-admin-profiles-request-threw");
              });
          }));
      }
    }
    function _(e, t) {
      var n = new Map(
        t.flatMap(function (e) {
          return e.id == null ? [] : [[e.id, e]];
        }),
      );
      o(
        "WAWebNewsletterGatingUtils",
      ).isNewsletterAdminProfilesIdOnlyResolutionEnabled() &&
        o("WAWebMsgCollection")
          .MsgCollection.getModelsArray()
          .forEach(function (t) {
            var r = o(
              "WAWebNewsletterAdminProfileReplacementForMsg",
            ).getNewsletterAdminProfileSnapshotId(t);
            if (!(r == null || g(t) !== e)) {
              var a = n.get(r);
              if (a != null) {
                var i = o(
                  "WAWebNewsletterAdminProfileReplacements",
                ).getNewsletterAdminProfileReplacement(e, r);
                i != null
                  ? t.set({ newsletterAdminProfileReplacement: i })
                  : f(t) != null && h(t, a);
              }
            }
          });
    }
    function f(e) {
      var t,
        n = o(
          "WAWebNewsletterAdminProfileReplacementForMsg",
        ).getNewsletterAdminProfileSnapshotId(e);
      return e.newsletterAdminProfile != null ||
        ((t = e.resolvedNewsletterAdminProfile) == null ? void 0 : t.id) === n
        ? null
        : n;
    }
    function g(e) {
      return o("WAJids").toNewsletterJid(e.id.remote.toJid());
    }
    function h(e, t) {
      e.set({ resolvedNewsletterAdminProfile: t });
    }
    l.createNewsletterAdminProfileHydration = d;
  },
  98,
);
