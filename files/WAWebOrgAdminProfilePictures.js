__d(
  "WAWebOrgAdminProfilePictures",
  [
    "WALogger",
    "WAPromiseTimeout",
    "WAWebBackendErrors",
    "WAWebContactSyncPrivacyHints",
    "WAWebGetProfilePicJob",
    "WAWebUsync",
    "WAWebUsyncUser",
    "WAWebWidFactory",
    "err",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m = 5e3;
    async function p(t) {
      var n = Array.from(new Set(t));
      if (n.length === 0)
        return {
          lateLookupByLID: new Map(),
          profilePictureURLByLID: new Map(),
          unavailableLIDs: new Set(),
        };
      try {
        var a,
          i = new Map(),
          l = new Set(),
          p = new (o("WAWebUsync").USyncQuery)()
            .withContext("interactive")
            .withMode("query")
            .withPictureProtocol(),
          f = 0,
          g = [];
        for (var h of n)
          try {
            var y = o("WAWebWidFactory").createUserLidOrThrow(h, "lid");
            i.set(y.toString(), h);
            var C = new (o("WAWebUsyncUser").USyncUser)().withId(y);
            (g.push({ user: C, wid: y }), p.withUser(C));
          } catch (e) {
            (f++, l.add(h));
          }
        if (
          (f > 0 &&
            o("WALogger")
              .WARN(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[org_admin] skipped ",
                    " invalid member LIDs",
                  ])),
                f,
              )
              .sendLogs("org-admin-profile-picture-invalid-lids"),
          i.size === 0)
        )
          return {
            lateLookupByLID: new Map(),
            profilePictureURLByLID: new Map(),
            unavailableLIDs: l,
          };
        await o("WAWebContactSyncPrivacyHints").attachUsyncPrivacyHints(g);
        var b = await p.execute(),
          v = (a = b.error.all) != null ? a : b.error.picture;
        if (v != null)
          throw (
            o("WALogger")
              .WARN(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "[org_admin] profile picture USync returned ",
                    "",
                  ])),
                v.errorCode,
              )
              .sendLogs("org-admin-profile-picture-usync-error"),
            r("err")("Organization member profile picture USync failed")
          );
        var S = new Map(),
          R = new Map();
        return (
          await Promise.all(
            b.list.map(async function (e) {
              var t = e.id,
                n = t == null ? null : i.get(t.toString());
              if (n != null) {
                var a = e.picture;
                if (typeof (a == null ? void 0 : a.id) != "number") {
                  (a == null || _(a.errorCode)) && l.add(n);
                  return;
                }
                var s = async function () {
                    try {
                      var e = await o("WAWebGetProfilePicJob").getProfilePic(
                          t,
                          { preview: !0 },
                        ),
                        a = e.eurl;
                      a === "" ? l.add(n) : R.set(n, a);
                    } catch (e) {
                      e instanceof
                        o("WAWebBackendErrors").ServerStatusCodeError &&
                      _(e.status)
                        ? l.add(n)
                        : o("WALogger")
                            .ERROR(
                              u ||
                                (u = babelHelpers.taggedTemplateLiteralLoose([
                                  "[org_admin] failed to resolve member profile picture",
                                ])),
                            )
                            .catching(r("getErrorSafe")(e))
                            .sendLogs("org-admin-profile-picture-fetch-failed");
                    }
                  },
                  d = s();
                try {
                  await o("WAPromiseTimeout").promiseTimeout(d, m);
                } catch (e) {
                  (o("WALogger")
                    .WARN(
                      c ||
                        (c = babelHelpers.taggedTemplateLiteralLoose([
                          "[org_admin] member profile picture took too long",
                        ])),
                    )
                    .sendLogs("org-admin-profile-picture-too-slow"),
                    S.set(n, d));
                }
              }
            }),
          ),
          { lateLookupByLID: S, profilePictureURLByLID: R, unavailableLIDs: l }
        );
      } catch (e) {
        var L = r("getErrorSafe")(e);
        throw (
          o("WALogger")
            .ERROR(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "[org_admin] failed to fetch member profile picture metadata",
                ])),
            )
            .catching(L)
            .sendLogs("org-admin-profile-picture-usync-failed"),
          L
        );
      }
    }
    function _(e) {
      return e === 401 || e === 404;
    }
    l.fetchOrgAdminProfilePictures = p;
  },
  98,
);
