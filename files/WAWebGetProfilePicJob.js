__d(
  "WAWebGetProfilePicJob",
  [
    "WAJids",
    "WALogger",
    "WASmaxProfilePictureGetRPC",
    "WAWebApiContact",
    "WAWebBackendErrors",
    "WAWebODS",
    "WAWebUserUtils",
    "WAWebWidToJid",
    "getErrorSafe",
    "justknobx",
    "requireDeferred",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = r("requireDeferred")("WAWebLidAwareContactsDB").__setRef(
        "WAWebGetProfilePicJob",
      );
    async function c(t, n) {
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
        u = n.tcToken,
        c = await o("WASmaxProfilePictureGetRPC").sendGetRPC({
          iqTarget: d(t),
          pictureType: s ? "preview" : "image",
          pictureId: i != null ? String(i) : void 0,
          pictureQuery: "url",
          pictureInvite: a,
          tCTokenMixinArgs: _(u),
          pictureCommonGid: f(r),
        });
      switch (c.name) {
        case "GetResponseSuccessPictureURL": {
          var m = c.value,
            p = m.pictureDirectPath,
            g = m.pictureHash,
            h = m.pictureId,
            y = m.pictureType,
            C = m.pictureUrl;
          return { tag: h, type: y, eurl: C, directPath: p, filehash: g };
        }
        case "GetResponseError": {
          var b = c.value.errorProfilePictureGetErrors.value;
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
          return Promise.reject(c.value.type);
      }
    }
    function d(e) {
      var t = r("justknobx")._("8806"),
        n = r("justknobx")._("1526");
      if (!t && !n) return o("WAWebWidToJid").widToChatJid(e);
      if (o("WAWebUserUtils").isMePnUser(e))
        return o("WAWebWidToJid").widToChatJid(
          t ? o("WAWebUserUtils").getMeLidUserOrThrow() : e,
        );
      if (n && m(e)) {
        var a = o("WAWebApiContact").getCurrentLid(e);
        return a != null
          ? o("WAWebWidToJid").widToChatJid(a)
          : (p(e), o("WAWebWidToJid").widToChatJid(e));
      }
      return o("WAWebWidToJid").widToChatJid(e);
    }
    function m(e) {
      return e.isRegularUserPn() && !e.isHosted() && !e.isCompanion();
    }
    async function p(e) {
      try {
        var t = await u.load(),
          n = await t.anyOfPhysicalPhoneMappingRows([e.toString()]);
        if (n.length > 0) {
          r("WAWebODS").incr("web.profile_pic.peer_pn_fallback.in_db");
          return;
        }
        var a = await t.bulkGetPhysicalPhoneRows([e.toJid(), e.toString()], !1),
          i = a[0],
          l = a[1],
          c = i != null ? i : l;
        c == null
          ? r("WAWebODS").incr(
              "web.profile_pic.peer_pn_fallback.unmapped.no_contact_row",
            )
          : c.isAddressBookContact !== 1
            ? r("WAWebODS").incr(
                "web.profile_pic.peer_pn_fallback.unmapped.non_address_book",
              )
            : c.isContactSyncCompleted === 1
              ? r("WAWebODS").incr(
                  "web.profile_pic.peer_pn_fallback.unmapped.address_book_synced",
                )
              : r("WAWebODS").incr(
                  "web.profile_pic.peer_pn_fallback.unmapped.address_book_unsynced",
                );
      } catch (e) {
        (r("WAWebODS").incr("web.profile_pic.peer_pn_fallback.db_error"),
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "trackPeerPnFallback: DB lookup failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("profile-pic-lid-db-fallback-failed", {
              sampling: 0.01,
            }));
      }
    }
    function _(e) {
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
    function f(e) {
      return e != null ? o("WAJids").toGroupJid(e.toString()) : null;
    }
    l.getProfilePic = c;
  },
  98,
);
