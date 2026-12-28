__d(
  "WAWebOrgAdminChannelChatAction",
  [
    "WAJids",
    "WALogger",
    "WAWebChatEntryPoint",
    "WAWebFollowNewsletter",
    "WAWebLoadNewsletterPreviewChatAction",
    "WAWebNewsletterCollection",
    "WAWebNewsletterMetadataGetters",
    "WAWebOpenNewsletterChat",
    "WAWebOpenNewsletterPreviewChat",
    "WAWebOrgManagedChannelsRepository",
    "WAWebQueryAndUpdateNewslettersMetadataAction",
    "WAWebWamEnumChannelEventSurface",
    "WAWebWamEnumTsSurface",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s;
    function u(e) {
      return r("WAWebNewsletterCollection").get(o("WAJids").toNewsletterJid(e));
    }
    async function c(e) {
      var t,
        n = (t = u(e)) == null ? void 0 : t.newsletterMetadata;
      if (
        !(
          n == null ||
          !o("WAWebNewsletterMetadataGetters").getIsSubscribedOrOwned(n)
        )
      ) {
        var r = o("WAJids").toNewsletterJid(e),
          a = await o(
            "WAWebQueryAndUpdateNewslettersMetadataAction",
          ).queryAndUpdateNewsletterMetadataAction(r, {
            fields: {
              description: !0,
              handle: !0,
              inviteLink: !0,
              membership: !0,
              muted: !0,
              name: !0,
              picture: !0,
              privacy: !0,
              state: !0,
              subscribers: !0,
              verification: !0,
            },
          });
        (a == null ? void 0 : a.newsletterMetadata) != null &&
          o(
            "WAWebOrgManagedChannelsRepository",
          ).updateOrgManagedChannelFollowerCount(
            e,
            o("WAWebNewsletterMetadataGetters").getSize(a.newsletterMetadata),
          );
      }
    }
    function d(t, n) {
      if (n == null) {
        o("WAWebOpenNewsletterPreviewChat").openNewsletterPreviewChat({
          chatEntryPoint: o("WAWebChatEntryPoint").ChatEntryPoint.InfoDrawer,
          discoverySurface: o("WAWebWamEnumTsSurface").TS_SURFACE
            .CHANNEL_PROFILE,
          identifier: o("WAJids").toNewsletterJid(t),
        });
        return;
      }
      o("WAWebOpenNewsletterChat")
        .openNewsletterChat({
          chatEntryPoint: o("WAWebChatEntryPoint").ChatEntryPoint.InfoDrawer,
          discoverySurface: o("WAWebWamEnumTsSurface").TS_SURFACE
            .CHANNEL_PROFILE,
          newsletter: n,
        })
        .catch(function (t) {
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[org-admin] opening a managed channel failed",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("org-admin-open-channel-failed");
        });
    }
    async function m(e) {
      var t = u(e);
      if (t == null)
        try {
          t = await o(
            "WAWebLoadNewsletterPreviewChatAction",
          ).loadNewsletterPreviewChat(o("WAJids").toNewsletterJid(e));
        } catch (e) {
          return (
            o("WALogger")
              .ERROR(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "[org-admin] loading a managed channel to follow failed",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("org-admin-follow-channel-load-failed"),
            !1
          );
        }
      return t == null
        ? !1
        : (await o("WAWebFollowNewsletter").followNewsletter(t, {
            discoverySurface: o("WAWebWamEnumTsSurface").TS_SURFACE
              .CHANNEL_PROFILE,
            eventSurface: o("WAWebWamEnumChannelEventSurface")
              .CHANNEL_EVENT_SURFACE.CHANNEL_PROFILE,
          }),
          !0);
    }
    ((l.getOrgAdminChannelChat = u),
      (l.refreshOrgAdminFollowedChannel = c),
      (l.openOrgAdminChannel = d),
      (l.followOrgAdminChannel = m));
  },
  98,
);
