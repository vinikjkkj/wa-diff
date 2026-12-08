__d(
  "WAWebGetProfilePicJob",
  [
    "WAJids",
    "WALogger",
    "WASmaxProfilePictureGetRPC",
    "WAWebApiContact",
    "WAWebBackendErrors",
    "WAWebUserUtils",
    "WAWebWidToJid",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    async function s(t, n) {
      if (t.isStatus() || t.isBroadcast())
        return (
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "getProfilePic failed with an invalid WID: ",
                  "",
                ])),
              t.toString(),
            )
            .verbose(),
          Promise.reject(
            new (o("WAWebBackendErrors").ServerStatusCodeError)(
              401,
              "getProfilePic failed with an invalid WID: " + t.toString(),
            ),
          )
        );
      var r = n.commonGid,
        a = n.invite,
        i = n.photoId,
        l = n.preview,
        s = l === void 0 ? !0 : l,
        m = n.tcToken,
        p = await o("WASmaxProfilePictureGetRPC").sendGetRPC({
          iqTarget: u(t),
          pictureType: s ? "preview" : "image",
          pictureId: i != null ? String(i) : void 0,
          pictureQuery: "url",
          pictureInvite: a,
          tCTokenMixinArgs: c(m),
          pictureCommonGid: d(r),
        });
      switch (p.name) {
        case "GetResponseSuccessPictureURL": {
          var _ = p.value,
            f = _.pictureDirectPath,
            g = _.pictureHash,
            h = _.pictureId,
            y = _.pictureType,
            C = _.pictureUrl;
          return { tag: h, type: y, eurl: C, directPath: f, filehash: g };
        }
        case "GetResponseError": {
          var b = p.value.errorProfilePictureGetErrors.value;
          return Promise.reject(
            new (o("WAWebBackendErrors").ServerStatusCodeError)(
              Number(b.code),
              b.text,
            ),
          );
        }
        case "GetResponseSuccessAvatarURLs":
        case "GetResponseSuccessNoData":
        case "GetResponseSuccessPictureBlob":
          return Promise.reject(p.value.type);
      }
    }
    function u(e) {
      var t = r("justknobx")._("8806"),
        n = r("justknobx")._("1526");
      if (!t && !n) return o("WAWebWidToJid").widToChatJid(e);
      if (o("WAWebUserUtils").isMePnUser(e))
        return o("WAWebWidToJid").widToChatJid(
          t ? o("WAWebUserUtils").getMeLidUserOrThrow() : e,
        );
      if (n && e.isRegularUserPn() && !e.isHosted() && !e.isCompanion()) {
        var a;
        return o("WAWebWidToJid").widToChatJid(
          (a = o("WAWebApiContact").getCurrentLid(e)) != null ? a : e,
        );
      }
      return o("WAWebWidToJid").widToChatJid(e);
    }
    function c(e) {
      var t;
      return (
        e != null &&
          (t = {
            privacyTokenContentsMixinArgs: {
              anyElementValue: new Uint8Array(e),
            },
          }),
        t
      );
    }
    function d(e) {
      return e != null ? o("WAJids").toGroupJid(e.toString()) : null;
    }
    l.getProfilePic = s;
  },
  98,
);
