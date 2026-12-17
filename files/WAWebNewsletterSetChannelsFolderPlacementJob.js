__d(
  "WAWebNewsletterSetChannelsFolderPlacementJob",
  [
    "WATimeUtils",
    "WAWebBackendApi",
    "WAWebChannelsFolderChatPreferenceSync",
    "WAWebSchemaChat",
    "WAWebSyncdCoreApi",
  ],
  function (t, n, r, o, a, i, l) {
    async function e(e) {
      if (e.length === 0) return [];
      var t = o("WAWebSchemaChat").getChatTable(),
        n = await c(t, e);
      if (n.length === 0) return [];
      var a = o("WATimeUtils").unixTimeMs(),
        i = await Promise.all(
          n.map(function (e) {
            return r(
              "WAWebChannelsFolderChatPreferenceSync",
            ).getPlacementMutation(a, e.shownInAll, e.id);
          }),
        ),
        l = [];
      return (
        await o("WAWebSyncdCoreApi").lockForSync(
          [],
          i,
          async function () {
            (await Promise.all(
              n.map(function (e) {
                return t.merge(e.id.toString(), {
                  newsletterShowInAll: e.shownInAll ? !0 : void 0,
                });
              }),
            ),
              l.push.apply(l, n));
          },
          "setChannelsFolderPlacement",
          function () {
            return d(t, n);
          },
        ),
        l.length > 0 &&
          o("WAWebBackendApi").frontendFireAndForget("chatCollectionUpdate", {
            updates: l.map(function (e) {
              var t = e.id,
                n = e.shownInAll;
              return { id: t, newsletterShowInAll: n ? !0 : void 0 };
            }),
          }),
        l.map(function (e) {
          var t = e.id;
          return t;
        })
      );
    }
    async function s(e) {
      var t = await o("WAWebSchemaChat").getChatTable().get(e.toString(), !1);
      return t == null ? null : t.newsletterShowInAll === !0;
    }
    async function u(e) {
      var t = o("WAWebSchemaChat").getChatTable(),
        n = await r(
          "WAWebChannelsFolderChatPreferenceSync",
        ).getPlacementMutation(o("WATimeUtils").unixTimeMs(), !1, e);
      (await o("WAWebSyncdCoreApi").lockForSync(
        [],
        [n],
        async function () {
          var n = await t.get(e.toString(), !1);
          n != null &&
            n.newsletterShowInAll === !0 &&
            (await t.merge(n.id, { newsletterShowInAll: void 0 }));
        },
        "resetUnfollowedChannelFolderPlacement",
      ),
        o("WAWebBackendApi").frontendFireAndForget("chatCollectionUpdate", {
          updates: [{ id: e, newsletterShowInAll: void 0 }],
        }));
    }
    async function c(e, t) {
      for (
        var n = await e.bulkGet(
            t.map(function (e) {
              return e.id.toString();
            }),
            !1,
          ),
          r = [],
          o = 0;
        o < t.length;
        o++
      ) {
        var a = n[o],
          i = t[o];
        a == null ||
          (a.newsletterShowInAll === !0) === i.shownInAll ||
          r.push(i);
      }
      return r;
    }
    async function d(e, t) {
      var n = await e.bulkGet(
        t.map(function (e) {
          return e.id.toString();
        }),
        !1,
      );
      return n.every(function (e) {
        return e != null;
      });
    }
    ((l.setChannelsFolderPlacement = e),
      (l.getStoredChannelShownInAll = s),
      (l.resetUnfollowedChannelFolderPlacement = u));
  },
  98,
);
