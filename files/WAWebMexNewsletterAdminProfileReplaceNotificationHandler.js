__d(
  "WAWebMexNewsletterAdminProfileReplaceNotificationHandler",
  [
    "WALogger",
    "WAWebBackendApi",
    "WAWebJidToWid",
    "WAWebNewsletterGatingUtils",
    "WAWebNewsletterValidationUtils",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    async function s(t, n) {
      var r,
        a,
        i = n.xwa2_notify_newsletter_on_admin_profile_replace,
        l = i == null ? void 0 : i.id,
        s = i == null ? void 0 : i.admin_profile,
        u = s == null ? void 0 : s.name;
      if (l == null || s == null || s.id === "" || u == null || u === "") {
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
      o(
        "WAWebNewsletterGatingUtils",
      ).isNewsletterStatusAdminProfileReceiverEnabled() &&
        o("WAWebBackendApi").frontendFireAndForget(
          "replaceNewsletterAdminProfile",
          {
            id: o("WAWebJidToWid").newsletterJidToWid(
              o("WAWebNewsletterValidationUtils").toNewsletterJidOrThrow(l),
            ),
            adminProfile: {
              id: s.id,
              name: u,
              pictureId: (r = s.picture) == null ? void 0 : r.id,
              pictureDirectPath:
                (a = s.picture) == null ? void 0 : a.direct_path,
            },
          },
        );
    }
    l.mexHandleNewsletterAdminProfileReplaceNotification = s;
  },
  98,
);
