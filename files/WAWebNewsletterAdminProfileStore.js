__d(
  "WAWebNewsletterAdminProfileStore",
  [
    "WATimeUtils",
    "WAWebModelStorageUtils",
    "WAWebSchemaNewsletterAdminProfile",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 30 * o("WATimeUtils").DAY_SECONDS;
    async function s(e, t) {
      if (
        !o(
          "WAWebSchemaNewsletterAdminProfile",
        ).canUseNewsletterAdminProfileTable()
      )
        return [];
      var n = await o("WAWebSchemaNewsletterAdminProfile")
          .getNewsletterAdminProfileTable()
          .bulkGet(
            t.map(function (t) {
              return [e, t];
            }),
          ),
        r = p();
      return n.flatMap(function (e) {
        return e == null || e.resolvedAt < r ? [] : [_(e)];
      });
    }
    async function u(e, t) {
      if (
        !o(
          "WAWebSchemaNewsletterAdminProfile",
        ).canUseNewsletterAdminProfileTable()
      )
        return [];
      var n = await o("WAWebSchemaNewsletterAdminProfile")
          .getNewsletterAdminProfileTable()
          .bulkGet(
            t.map(function (t) {
              return [e, t];
            }),
          ),
        r = p();
      return n.flatMap(function (e) {
        return (e == null ? void 0 : e.isReplacement) === !0 &&
          e.resolvedAt >= r
          ? [_(e)]
          : [];
      });
    }
    async function c(e, t) {
      if (
        !o(
          "WAWebSchemaNewsletterAdminProfile",
        ).canUseNewsletterAdminProfileTable()
      )
        return t;
      var n = o("WATimeUtils").unixTime(),
        r = t.flatMap(function (t) {
          var r = t.id,
            o = t.name,
            a = t.pictureDirectPath,
            i = t.pictureId;
          return r == null || r === "" || r === "0"
            ? []
            : [
                {
                  newsletterJid: e,
                  adminProfileId: r,
                  name: o,
                  pictureId: i,
                  pictureDirectPath: a,
                  resolvedAt: n,
                },
              ];
        });
      return r.length === 0
        ? t
        : o("WAWebModelStorageUtils")
            .getStorage()
            .lock(
              ["newsletter-admin-profile"],
              async function () {
                var n = o(
                    "WAWebSchemaNewsletterAdminProfile",
                  ).getNewsletterAdminProfileTable(),
                  a = await n.bulkGet(
                    r.map(function (t) {
                      var n = t.adminProfileId;
                      return [e, n];
                    }),
                  ),
                  i = p(),
                  l = new Map();
                for (var s of a)
                  (s == null ? void 0 : s.isReplacement) === !0 &&
                    s.resolvedAt >= i &&
                    l.set(s.adminProfileId, s);
                var u = r.filter(function (e) {
                  var t = e.adminProfileId;
                  return !l.has(t);
                });
                return (
                  u.length > 0 && (await n.bulkCreateOrReplace(u)),
                  t.flatMap(function (e) {
                    var t = e.id,
                      n = t == null ? null : l.get(t);
                    return n == null ? [e] : [_(n)];
                  })
                );
              },
              "storeNewsletterAdminProfiles",
            );
    }
    async function d(e, t) {
      var n = t.id,
        r = t.name,
        a = t.pictureDirectPath,
        i = t.pictureId;
      if (
        !(
          n == null ||
          n === "" ||
          n === "0" ||
          !o(
            "WAWebSchemaNewsletterAdminProfile",
          ).canUseNewsletterAdminProfileTable()
        )
      ) {
        var l = {
          newsletterJid: e,
          adminProfileId: n,
          name: r,
          pictureId: i,
          pictureDirectPath: a,
          resolvedAt: o("WATimeUtils").unixTime(),
          isReplacement: !0,
        };
        await o("WAWebModelStorageUtils")
          .getStorage()
          .lock(
            ["newsletter-admin-profile"],
            async function () {
              await o("WAWebSchemaNewsletterAdminProfile")
                .getNewsletterAdminProfileTable()
                .createOrReplace(l);
            },
            "storeNewsletterAdminProfileReplacement",
          );
      }
    }
    async function m() {
      o(
        "WAWebSchemaNewsletterAdminProfile",
      ).canUseNewsletterAdminProfileTable() &&
        (await o("WAWebSchemaNewsletterAdminProfile")
          .getNewsletterAdminProfileTable()
          .bulkDeleteRange(["resolvedAt"], 0, p()));
    }
    function p() {
      return o("WATimeUtils").pastUnixTime(e);
    }
    function _(e) {
      var t = e.adminProfileId,
        n = e.name,
        r = e.pictureDirectPath,
        o = e.pictureId;
      return { id: t, name: n, pictureId: o, pictureDirectPath: r };
    }
    ((l.getStoredNewsletterAdminProfiles = s),
      (l.getStoredNewsletterAdminProfileReplacements = u),
      (l.storeNewsletterAdminProfiles = c),
      (l.storeNewsletterAdminProfileReplacement = d),
      (l.deleteExpiredNewsletterAdminProfiles = m));
  },
  98,
);
