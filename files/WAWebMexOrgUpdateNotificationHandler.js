__d(
  "WAWebMexOrgUpdateNotificationHandler",
  [
    "WALogger",
    "WAWebBackendApi",
    "WAWebCallsOnlyGating",
    "WAWebDBOrgUpdate",
    "WAWebMexOrgUpdateNotificationHandlerQuery.graphql",
    "WAWebOrgGatingUtils",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u, c, d, m, p;
    e !== void 0 ||
      (e = n("WAWebMexOrgUpdateNotificationHandlerQuery.graphql"));
    var _ = /^\d+$/;
    async function f(e, t) {
      var n = t.xwa2_notify_org_on_update;
      if (n == null)
        throw r("err")("unexpected null xwa2_notify_org_on_update");
      if (
        !(
          o("WAWebCallsOnlyGating").isCallsOnlyModeEnabled() ||
          !o("WAWebOrgGatingUtils").isOrgsEnabled()
        )
      ) {
        var a = n.org_id,
          i = n.org_updated_ts_usec;
        if (a.trim() === "" || !_.test(i)) {
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[org-notification] ignored a malformed org update",
                ])),
            )
            .sendLogs("org-update-malformed");
          return;
        }
        e: {
          var l = n.status;
          if (l === "DELETED") {
            await g(a, i);
            break e;
          }
          if (l === "ACTIVE") {
            await h(a, i, n);
            break e;
          }
          {
            var c = l;
            o("WALogger").LOG(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[org-notification] ignored an org update with status ",
                  "",
                ])),
              c,
            );
            break e;
          }
        }
      }
    }
    async function g(e, t) {
      var n = await o("WAWebDBOrgUpdate").applyOrgDeletion(e, t);
      n.status === "deleted" &&
        (o("WALogger").LOG(
          c ||
            (c = babelHelpers.taggedTemplateLiteralLoose([
              "[org-notification] dropped an org the viewer no longer belongs to",
            ])),
        ),
        o("WAWebBackendApi").frontendFireAndForget("applyOrgRows", {
          isFullList: !0,
          rows: n.orgs,
        }));
    }
    async function h(e, t, n) {
      var r = y(n);
      if (r == null) {
        o("WALogger")
          .WARN(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "[org-notification] ignored an org update without a name",
              ])),
          )
          .sendLogs("org-update-missing-name");
        return;
      }
      var a = await o("WAWebDBOrgUpdate").applyOrgMetadataUpdate(e, t, r);
      a.status === "applied" &&
        (o("WALogger").LOG(
          m ||
            (m = babelHelpers.taggedTemplateLiteralLoose([
              "[org-notification] applied an org update",
            ])),
        ),
        o("WAWebBackendApi").frontendFireAndForget("applyOrgRows", {
          isFullList: !1,
          rows: [a.org],
        }),
        a.org.isMemberDirectoryEnabled !== !0 &&
          (o("WALogger").LOG(
            p ||
              (p = babelHelpers.taggedTemplateLiteralLoose([
                "[org-notification] a hidden directory was reopened, syncing orgs",
              ])),
          ),
          o("WAWebBackendApi").frontendFireAndForget("syncOrgsInBackground", {
            forceDirectories: !1,
            forceList: !0,
          })));
    }
    function y(e) {
      var t,
        n,
        r,
        o,
        a,
        i = e.name;
      return i == null || i.trim() === ""
        ? null
        : {
            coverPhotoHandle: (t = e.cover_photo) == null ? void 0 : t.handle,
            coverPhotoUrl: (n = e.cover_photo) == null ? void 0 : n.uri,
            description: e.description,
            iconHandle: (r = e.icon) == null ? void 0 : r.handle,
            iconThumbUrl: (o = e.icon) == null ? void 0 : o.uri,
            memberTagOptions:
              (a = e.member_tag_options) == null
                ? void 0
                : a.flatMap(function (e) {
                    return e == null ? [] : [e];
                  }),
            name: i,
          };
    }
    l.mexHandleOrgUpdate = f;
  },
  98,
);
