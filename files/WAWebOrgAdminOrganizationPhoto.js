__d(
  "WAWebOrgAdminOrganizationPhoto",
  [
    "WALogger",
    "WAWebBackendRuntime",
    "WAWebContactProfilePicThumbBridge",
    "WAWebImageUtils",
    "WAWebMediaLoad",
    "WAWebNonEmptyString",
    "WAWebOrgAdminGroupRequestPacers",
    "WAWebProfileCropConstants",
    "WAWebProfilePicThumbCollection",
    "WAWebProfilePictureService",
    "err",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u;
    function c(e) {
      var t;
      return (t = o("WAWebNonEmptyString").asMaybeNonEmptyString(
        e == null ? void 0 : e.iconLargeURI,
      )) != null
        ? t
        : o("WAWebNonEmptyString").asMaybeNonEmptyString(
            e == null ? void 0 : e.iconURI,
          );
    }
    async function d(t) {
      var n = null;
      try {
        var a;
        n = await f(t);
        var i = await o("WAWebMediaLoad").image(n),
          l = i.fullHeight,
          s = i.fullWidth,
          u = Math.min(l, s),
          c = Math.min(
            Math.max(u, (a = o("WAWebProfileCropConstants")).PROF_PIC_MIN_SIDE),
            a.PROF_PIC_MAX_SIDE,
          ),
          d = {
            sHeight: u,
            sWidth: u,
            sX: (s - u) / 2,
            sY: (l - u) / 2,
            src: n,
            whiteBackground: !0,
          },
          m = await Promise.all([
            o("WAWebImageUtils").crop(
              babelHelpers.extends({}, d, { dHeight: c, dWidth: c }),
            ),
            o("WAWebImageUtils").crop(
              babelHelpers.extends({}, d, {
                dHeight: a.PROF_PIC_THUMB_SIDE,
                dWidth: a.PROF_PIC_THUMB_SIDE,
              }),
            ),
          ]),
          p = m[0],
          _ = m[1];
        return {
          full: o("WAWebNonEmptyString").asNonEmptyString(p.images.dataUrl),
          thumb: o("WAWebNonEmptyString").asNonEmptyString(_.images.dataUrl),
        };
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[org-admin] organization photo could not be loaded",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("org-admin-organization-photo-load-failed"),
          null
        );
      } finally {
        n != null && window.URL.revokeObjectURL(n);
      }
    }
    async function m(e) {
      var t = null;
      try {
        return ((t = await f(e)), await o("WAWebMediaLoad").image(t), t);
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[org-admin] saved photo could not be loaded",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("org-admin-saved-photo-load-failed"),
          t != null && window.URL.revokeObjectURL(t),
          null
        );
      }
    }
    async function p(e, t) {
      try {
        var n = await t;
        if (n == null) return !1;
        if (
          (await o(
            "WAWebOrgAdminGroupRequestPacers",
          ).setPhotoPacer.waitForTurn(),
          _(e))
        )
          return !0;
        var a = await (
            o("WAWebBackendRuntime").isWebDiBackendEnabled()
              ? o("WAWebBackendRuntime").runtime(
                  o("WAWebProfilePictureService").ProfilePictureService,
                ).sendSetPicture
              : o("WAWebContactProfilePicThumbBridge").sendSetPicture
          )(e, n.thumb, n.full),
          i = a.eurl,
          l = a.tag;
        return (
          _(e, l) ||
            o("WAWebProfilePicThumbCollection")
              .ProfilePicThumbCollection.gadd(e)
              .set({ eurl: i, tag: l }),
          !0
        );
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[org-admin] photo of a created group dropped",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("org-admin-created-group-photo-failed"),
          !1
        );
      }
    }
    function _(e, t) {
      var n = o("WAWebProfilePicThumbCollection").ProfilePicThumbCollection.get(
          e,
        ),
        r = o("WAWebNonEmptyString").asMaybeNonEmptyString(
          n == null ? void 0 : n.tag,
        );
      return (
        (n == null ? void 0 : n.pendingPic) != null || (r != null && r !== t)
      );
    }
    async function f(e) {
      var t = await window.fetch(e, { cache: "no-store" });
      if (!t.ok)
        throw r("err")(
          "organization photo fetch failed with status %s",
          t.status,
        );
      return window.URL.createObjectURL(await t.blob());
    }
    ((l.getOrgAdminOrganizationPhotoURL = c),
      (l.loadOrgAdminPhotoImages = d),
      (l.loadOrgAdminLocalPhotoURL = m),
      (l.setOrgAdminGroupPhotoQuietly = p));
  },
  98,
);
