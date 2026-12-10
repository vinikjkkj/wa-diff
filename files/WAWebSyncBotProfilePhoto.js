__d(
  "WAWebSyncBotProfilePhoto",
  [
    "WATimeUtils",
    "WAWebModelStorageUtils",
    "WAWebPersistBotProfiles",
    "WAWebWassBotProfileMapper",
  ],
  function (t, n, r, o, a, i, l) {
    async function e(e, t, n) {
      var r = await o("WAWebModelStorageUtils")
        .getStorage()
        .lock(
          ["profile-pic-thumb"],
          async function (r) {
            var a = r[0],
              i = await a.get(e.toString()),
              l = s(t, i, n);
            if (l == null) return null;
            var u = babelHelpers.extends({ id: e.toString(), tag: "bot" }, l, {
              previewDirectPath: null,
              fullDirectPath: null,
              filehash: null,
              timestamp: o("WATimeUtils").unixTimeMs(),
            });
            return d(i, u) ? i : (await a.bulkCreateOrMerge([u]), u);
          },
          "syncBotProfilePhoto",
        );
      if (r != null) {
        var a = await o("WAWebModelStorageUtils")
          .getStorage()
          .table("profile-pic-thumb")
          .get(e.toString());
        a != null &&
          a.timestamp === r.timestamp &&
          o("WAWebPersistBotProfiles").applyCommittedBotProfilePic(a);
      }
    }
    function s(e, t, n) {
      var r = e.profilePicState;
      return u(r, t, n)
        ? null
        : r === "ABSENT"
          ? (t == null ? void 0 : t.tag) === "bot" ||
            (t == null ? void 0 : t.tag) === "meta-ai-thread-picked"
            ? { eurl: null, previewEurl: null }
            : null
          : r === "UNAVAILABLE"
            ? null
            : c(e.profilePicThumbUrl, e.profilePicFullUrl);
    }
    function u(e, t, n) {
      var r;
      return (t == null ? void 0 : t.tag) !== "meta-ai-thread-picked"
        ? !1
        : e == null || ((r = t.timestamp) != null ? r : 0) >= n;
    }
    function c(e, t) {
      var n,
        r = o("WAWebWassBotProfileMapper").emptyToNull(e),
        a = (n = o("WAWebWassBotProfileMapper").emptyToNull(t)) != null ? n : r;
      return a == null ? null : { eurl: a, previewEurl: r != null ? r : a };
    }
    function d(e, t) {
      return (
        e != null &&
        e.eurl === t.eurl &&
        e.previewEurl === t.previewEurl &&
        e.previewDirectPath == null &&
        e.fullDirectPath == null &&
        e.filehash == null
      );
    }
    l.syncBotProfilePhoto = e;
  },
  98,
);
