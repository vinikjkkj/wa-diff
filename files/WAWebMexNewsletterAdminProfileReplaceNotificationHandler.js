__d(
  "WAWebMexNewsletterAdminProfileReplaceNotificationHandler",
  [
    "WALogger",
    "WAWebBackendApi",
    "WAWebJidToWid",
    "WAWebNewsletterAdminProfileStore",
    "WAWebNewsletterGatingUtils",
    "WAWebNewsletterValidationUtils",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s;
    async function u(t, n) {
      var a,
        i,
        l = n.xwa2_notify_newsletter_on_admin_profile_replace,
        u = l == null ? void 0 : l.id,
        c = l == null ? void 0 : l.admin_profile,
        d = c == null ? void 0 : c.name;
      if (u == null || c == null || c.id === "" || d == null || d === "") {
        o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[mex][newsletter] admin_profile_replace without a channel, a profile id or a profile name",
              ])),
          )
          .tags("mex", "newsletter")
          .sendLogs("newsletter-mex-admin-profile-replace-incomplete");
        return;
      }
      var m = o(
        "WAWebNewsletterGatingUtils",
      ).isNewsletterAdminProfilesIdOnlyResolutionEnabled();
      if (
        !(
          !m &&
          !o(
            "WAWebNewsletterGatingUtils",
          ).isNewsletterStatusAdminProfileReceiverEnabled()
        )
      ) {
        var p = o("WAWebNewsletterValidationUtils").toNewsletterJidOrThrow(u),
          _ = {
            id: c.id,
            name: d,
            pictureId: (a = c.picture) == null ? void 0 : a.id,
            pictureDirectPath: (i = c.picture) == null ? void 0 : i.direct_path,
          };
        if (
          (o("WAWebBackendApi").frontendFireAndForget(
            "replaceNewsletterAdminProfile",
            { id: o("WAWebJidToWid").newsletterJidToWid(p), adminProfile: _ },
          ),
          m)
        )
          try {
            await o(
              "WAWebNewsletterAdminProfileStore",
            ).storeNewsletterAdminProfileReplacement(p, _);
          } catch (e) {
            o("WALogger")
              .WARN(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "[newsletter][admin-profiles] could not store replacement",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("newsletter-admin-profile-replacement-store-failed");
          }
      }
    }
    l.mexHandleNewsletterAdminProfileReplaceNotification = u;
  },
  98,
);
