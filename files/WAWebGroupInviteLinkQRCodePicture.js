__d(
  "WAWebGroupInviteLinkQRCodePicture",
  [
    "WALogger",
    "WAWebMediaLoad",
    "WAWebProfilePicThumbCollection",
    "WAWebProfilePicThumbGetters",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = 0.3;
    async function u(t, n, a) {
      var i,
        l = o("WAWebProfilePicThumbCollection").ProfilePicThumbCollection.get(
          t,
        ),
        u =
          (i = o("WAWebProfilePicThumbGetters").getMaybeImgFull(l)) != null
            ? i
            : o("WAWebProfilePicThumbGetters").getMaybeImg(l);
      if (u == null) return null;
      try {
        return {
          type: "image",
          height: a,
          image: await o("WAWebMediaLoad").loadImage(u),
          radius: a * (n ? s : 0.5),
          width: a,
        };
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-invite-qr-code] drawing the image without the group photo, which did not load",
                ])),
            )
            .catching(r("getErrorSafe")(t)),
          null
        );
      }
    }
    l.loadGroupInviteLinkQRCodePicture = u;
  },
  98,
);
