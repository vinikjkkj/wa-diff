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
      ),
      c = r("requireDeferred")("WAWebSimpleSignalPNToFBIDMigration").__setRef(
        "WAWebGetProfilePicJob",
      );
    async function d(t, n) {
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
        d = t.isPnBot()
          ? (await c.load()).maybeReplaceDeprecatedBotPnWithFbid(t)
          : t,
        p = await o("WASmaxProfilePictureGetRPC").sendGetRPC({
          iqTarget: m(d),
          pictureType: s ? "preview" : "image",
          pictureId: i != null ? String(i) : void 0,
          pictureQuery: "url",
          pictureInvite: a,
          tCTokenMixinArgs: f(u),
          pictureCommonGid: g(r),
        });
      switch (p.name) {
        case "GetResponseSuccessPictureURL": {
          var _ = p.value,
            h = _.pictureDirectPath,
            y = _.pictureHash,
            C = _.pictureId,
            b = _.pictureType,
            v = _.pictureUrl;
          return { tag: C, type: b, eurl: v, directPath: h, filehash: y };
        }
        case "GetResponseError": {
          var S = p.value.errorProfilePictureGetErrors.value;
          return Promise.reject(
            new (o("WAWebBackendErrors").ServerStatusCodeError)(
              Number(S.code),
              S.text,
            ),
          );
        }
        case "GetResponseSuccessAvatarURLs":
        case "GetResponseSuccessNoData":
        case "GetResponseSuccessPictureBlob":
          return Promise.reject(p.value.type);
      }
    }
    function m(e) {
      var t = r("justknobx")._("8806"),
        n = r("justknobx")._("1526");
      if (!t && !n) return o("WAWebWidToJid").widToChatJid(e);
      if (o("WAWebUserUtils").isMePnUser(e))
        return o("WAWebWidToJid").widToChatJid(
          t ? o("WAWebUserUtils").getMeLidUserOrThrow() : e,
        );
      if (n && p(e)) {
        var a = o("WAWebApiContact").getCurrentLid(e);
        return a != null
          ? o("WAWebWidToJid").widToChatJid(a)
          : (_(e), o("WAWebWidToJid").widToChatJid(e));
      }
      return o("WAWebWidToJid").widToChatJid(e);
    }
    function p(e) {
      return e.isRegularUserPn() && !e.isHosted() && !e.isCompanion();
    }
    async function _(e) {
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
    function f(e) {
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
    function g(e) {
      return e != null ? o("WAJids").toGroupJid(e.toString()) : null;
    }
    l.getProfilePic = d;
  },
  98,
);
