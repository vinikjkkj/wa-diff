__d(
  "WAWebPersistBotProfiles",
  [
    "WAWebBotProfileCollection",
    "WAWebMetaAiThreadPresenceLatch",
    "WAWebProfilePicThumbCollection",
    "WAWebSchemaBotProfile",
    "WAWebWidFactory",
  ],
  function (t, n, r, o, a, i, l) {
    var e = ["commands", "id", "prompts"],
      s = ["name"];
    async function u(t) {
      (await o("WAWebSchemaBotProfile")
        .getBotProfileTable()
        .bulkCreateOrMerge(
          t.map(function (t) {
            var n = t.commands,
              r = t.id,
              o = t.prompts,
              a = babelHelpers.objectWithoutPropertiesLoose(t, e);
            return babelHelpers.extends(
              {
                id: r.toString(),
                prompts: JSON.stringify(o),
                commands: JSON.stringify(n),
              },
              a,
            );
          }),
        ),
        t.forEach(function (e) {
          return o("WAWebBotProfileCollection").BotProfileCollection.gadd(
            babelHelpers.extends({ id: e.id }, e),
          );
        }),
        await o("WAWebMetaAiThreadPresenceLatch").latchMetaAiThreadPresence(t));
    }
    function c(e) {
      o("WAWebProfilePicThumbCollection")
        .ProfilePicThumbCollection.gadd(o("WAWebWidFactory").createWid(e.id))
        .set(
          babelHelpers.extends({}, e, {
            id: o("WAWebWidFactory").createWid(e.id),
            stale: !1,
          }),
        );
    }
    async function d(e, t) {
      return m([{ fields: t, wid: e }]);
    }
    async function m(e) {
      if (e.length !== 0) {
        var t = e.map(function (e) {
          var t = e.fields,
            n = e.wid;
          return { fields: p(t), wid: n };
        });
        (await o("WAWebSchemaBotProfile")
          .getBotProfileTable()
          .bulkCreateOrMerge(
            t.map(function (e) {
              var t = e.fields,
                n = e.wid;
              return babelHelpers.extends({ id: n.toString() }, t);
            }),
          ),
          t.forEach(function (e) {
            var t = e.fields,
              n = e.wid;
            return o("WAWebBotProfileCollection").BotProfileCollection.gadd(
              babelHelpers.extends({ id: n }, t),
            );
          }),
          await o("WAWebMetaAiThreadPresenceLatch").latchMetaAiThreadPresence(
            t.map(function (e) {
              var t = e.fields;
              return t;
            }),
          ));
      }
    }
    function p(e) {
      var t = e.name,
        n = babelHelpers.objectWithoutPropertiesLoose(e, s);
      return t != null && t !== ""
        ? babelHelpers.extends({}, n, { name: t })
        : n;
    }
    function _(e) {
      return e != null && (e.name != null || e.lastFetchedTimeMs != null);
    }
    async function f(e) {
      return _(
        await o("WAWebSchemaBotProfile").getBotProfileTable().get(e.toString()),
      );
    }
    ((l.persistBotProfiles = u),
      (l.applyCommittedBotProfilePic = c),
      (l.mergeBotSupportFields = d),
      (l.mergeBotSupportFieldsBatch = m),
      (l.isStoredBotProfile = _),
      (l.hasStoredBotProfile = f));
  },
  98,
);
