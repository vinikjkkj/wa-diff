__d(
  "WAWebNewsletterAdminProfileCache",
  [
    "WALogger",
    "WAWebLruCacheMap",
    "WAWebMexFetchNewsletterAdminProfilesJob",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = 100,
      c = new (o("WAWebLruCacheMap").LruCacheMap)({ sizeLimit: u }),
      d = new Set();
    function m(t, n) {
      var a = b(t, n),
        i = c.get(a);
      if (i != null) return i.profile;
      var l = { profile: Promise.resolve(null), fetchedProfile: null };
      return (
        (l.profile = g(t, n).then(
          function (e) {
            var t = y(a, l);
            return t != null
              ? t
              : (e != null ? ((l.fetchedProfile = e), h()) : C(a, l), e);
          },
          function (t) {
            return (
              C(a, l),
              o("WALogger")
                .WARN(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "[newsletter-admin-profile] could not fetch the admin profile that posted a channel status",
                    ])),
                )
                .catching(r("getErrorSafe")(t))
                .sendLogs("newsletter-status-admin-profile-fetch-failed"),
              y(a, l)
            );
          },
        )),
        c.set(a, l),
        l.profile
      );
    }
    function p(e, t) {
      var n;
      return (n = c.get(b(e, t))) == null ? void 0 : n.fetchedProfile;
    }
    function _(e, t, n) {
      (c.set(b(e, t), { profile: Promise.resolve(n), fetchedProfile: n }), h());
    }
    function f(e) {
      return (
        d.add(e),
        function () {
          d.delete(e);
        }
      );
    }
    async function g(e, t) {
      var n = await o(
        "WAWebMexFetchNewsletterAdminProfilesJob",
      ).mexFetchNewsletterAdminProfiles(e, [t]);
      return n.find(function (e) {
        var n = e.id;
        return n === t;
      });
    }
    function h() {
      d.forEach(function (e) {
        try {
          e();
        } catch (e) {
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[newsletter-admin-profile] an admin profile subscriber failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("newsletter-status-admin-profile-subscriber-failed");
        }
      });
    }
    function y(e, t) {
      var n = c.get(e);
      return n != null && n !== t ? n.fetchedProfile : null;
    }
    function C(e, t) {
      c.get(e) === t && c.delete(e);
    }
    function b(e, t) {
      return e + "/" + t;
    }
    ((l.resolveNewsletterAdminProfile = m),
      (l.getFetchedNewsletterAdminProfile = p),
      (l.replaceCachedNewsletterAdminProfile = _),
      (l.subscribeToNewsletterAdminProfiles = f));
  },
  98,
);
