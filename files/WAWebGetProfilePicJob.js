__d(
  "WAWebGetProfilePicJob",
  [
    "WABatcher",
    "WAJids",
    "WALogger",
    "WASmaxProfilePictureGetRPC",
    "WAWebApiContact",
    "WAWebBackendErrors",
    "WAWebODS",
    "WAWebUserUtils",
    "WAWebWidFactory",
    "WAWebWidToJid",
    "getErrorSafe",
    "justknobx",
    "requireDeferred",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d = (c = r("requireDeferred"))("WAWebDBCreateLidPnMappings").__setRef(
        "WAWebGetProfilePicJob",
      ),
      m = c("WAWebLidAwareContactsDB").__setRef("WAWebGetProfilePicJob"),
      p = c("WAWebSimpleSignalPNToFBIDMigration").__setRef(
        "WAWebGetProfilePicJob",
      ),
      _ = c("WAWebUsync").__setRef("WAWebGetProfilePicJob"),
      f = c("WAWebUsyncUser").__setRef("WAWebGetProfilePicJob"),
      g = 50,
      h = 100;
    async function y(t, n) {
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
        c = t.isPnBot()
          ? (await p.load()).maybeReplaceDeprecatedBotPnWithFbid(t)
          : t,
        d = await C(c),
        m = await o("WASmaxProfilePictureGetRPC").sendGetRPC({
          iqTarget: d,
          pictureType: s ? "preview" : "image",
          pictureId: i != null ? String(i) : void 0,
          pictureQuery: "url",
          pictureInvite: a,
          tCTokenMixinArgs: L(u),
          pictureCommonGid: E(r),
        });
      switch (m.name) {
        case "GetResponseSuccessPictureURL": {
          var _ = m.value,
            f = _.pictureDirectPath,
            g = _.pictureHash,
            h = _.pictureId,
            y = _.pictureType,
            b = _.pictureUrl;
          return { tag: h, type: y, eurl: b, directPath: f, filehash: g };
        }
        case "GetResponseError": {
          var v = m.value.errorProfilePictureGetErrors.value;
          return Promise.reject(
            new (o("WAWebBackendErrors").ServerStatusCodeError)(
              Number(v.code),
              v.text,
            ),
          );
        }
        case "GetResponseSuccessAvatarURLs":
        case "GetResponseSuccessNoData":
        case "GetResponseSuccessPictureBlob":
          return Promise.reject(m.value.type);
      }
    }
    async function C(e) {
      return o("WAWebUserUtils").isMePnUser(e)
        ? o("WAWebWidToJid").widToChatJid(
            r("justknobx")._("8806")
              ? o("WAWebUserUtils").getMeLidUserOrThrow()
              : e,
          )
        : S(e)
          ? b(e)
          : o("WAWebWidToJid").widToChatJid(e);
    }
    async function b(e) {
      var t = o("WAWebApiContact").getCurrentLid(e);
      if (t != null) return o("WAWebWidToJid").widToChatJid(t);
      if (!r("justknobx")._("1147"))
        return (R(e), o("WAWebWidToJid").widToChatJid(e));
      var n = await v(e);
      if (n != null)
        return (
          r("WAWebODS").incr("web.profile_pic.peer_lid_usync.hit"),
          o("WAWebWidToJid").widToChatJid(n)
        );
      throw (
        r("WAWebODS").incr("web.profile_pic.peer_lid_usync.miss"),
        new (o("WAWebBackendErrors").ServerStatusCodeError)(
          404,
          "no LID for profile picture",
        )
      );
    }
    var v = o("WABatcher").batch(
      { delayMs: g, maxSize: h },
      async function (e) {
        var t = await Promise.all([_.load(), f.load()]),
          n = t[0].USyncQuery,
          a = t[1].USyncUser,
          i = new Map(
            e.map(function (e) {
              return [e.toString(), e];
            }),
          ),
          l = new n()
            .withContext("background")
            .withMode("query")
            .withLidProtocol();
        for (var u of i.values()) l.withUser(new a().withId(u));
        var c = await l.execute();
        if (c.error.all != null || c.error.lid != null)
          throw new (o("WAWebBackendErrors").ServerStatusCodeError)(
            500,
            "lid usync error",
          );
        var m = new Map(),
          p = [];
        for (var g of c.list) {
          var h = g.lid,
            y = g.id != null ? i.get(g.id.toString()) : null;
          if (y != null && typeof h == "string") {
            var C = o("WAWebWidFactory").createUserLidOrThrow(h);
            (m.set(y.toString(), C), p.push({ pn: y, lid: C }));
          }
        }
        return (
          p.length > 0 &&
            d
              .load()
              .then(function (e) {
                var t = e.createLidPnMappings;
                return t({
                  mappings: p,
                  write: "now",
                  learningSource: "usync",
                });
              })
              .catch(function (e) {
                o("WALogger")
                  .WARN(
                    s ||
                      (s = babelHelpers.taggedTemplateLiteralLoose([
                        "lookupPeerLidBatched: persist mapping failed",
                      ])),
                  )
                  .catching(r("getErrorSafe")(e));
              }),
          e.map(function (e) {
            var t;
            return (t = m.get(e.toString())) != null ? t : null;
          })
        );
      },
    );
    function S(e) {
      return e.isRegularUserPn() && !e.isHosted() && !e.isCompanion();
    }
    async function R(e) {
      try {
        var t = await m.load(),
          n = await t.anyOfPhysicalPhoneMappingRows([e.toString()]);
        if (n.length > 0) {
          r("WAWebODS").incr("web.profile_pic.peer_pn_fallback.in_db");
          return;
        }
        var a = await t.bulkGetPhysicalPhoneRows([e.toJid(), e.toString()], !1),
          i = a[0],
          l = a[1],
          s = i != null ? i : l;
        s == null
          ? r("WAWebODS").incr(
              "web.profile_pic.peer_pn_fallback.unmapped.no_contact_row",
            )
          : s.isAddressBookContact !== 1
            ? r("WAWebODS").incr(
                "web.profile_pic.peer_pn_fallback.unmapped.non_address_book",
              )
            : s.isContactSyncCompleted === 1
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
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "trackPeerPnFallback: DB lookup failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("profile-pic-lid-db-fallback-failed", {
              sampling: 0.01,
            }));
      }
    }
    function L(e) {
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
    function E(e) {
      return e != null ? o("WAJids").toGroupJid(e.toString()) : null;
    }
    l.getProfilePic = y;
  },
  98,
);
