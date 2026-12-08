__d(
  "WAWebNoteAction",
  [
    "invariant",
    "WALogger",
    "WATimeUtils",
    "WAWebDBNoteDatabaseApi",
    "WAWebGetOnlyNoteByChatJidJob",
    "WAWebMobilePlatforms",
    "WAWebNoteCollection",
    "WAWebNoteModel",
    "WAWebNoteSync",
    "WAWebNotesIdUtils",
    "WAWebSchemaNote",
    "WAWebSyncdCoreApi",
    "err",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e, u;
    async function c(e) {
      if (
        !o("WAWebNoteCollection").NoteCollection.hasCachedQueryForChatJid(e)
      ) {
        var t = await o("WAWebGetOnlyNoteByChatJidJob").getOnlyNoteByChatJidJob(
          { chatJid: e },
        );
        o("WAWebNoteCollection").NoteCollection.updateCollectionFromDB(e, t);
      }
      return o("WAWebNoteCollection").NoteCollection.maybeGetNoteByChatJid(e);
    }
    async function d(e) {
      var t = e.chatJid,
        n = e.content,
        r = e.onLocalCommit,
        o = e.type;
      await p({ actionType: "add", noteType: o, chatJid: t, content: n }, r);
    }
    async function m(e) {
      var t = e.chatJid,
        n = e.content,
        r = e.createdAt,
        o = e.id,
        a = e.onLocalCommit,
        i = e.type;
      await p(
        {
          actionType: "edit",
          id: o,
          noteType: i,
          chatJid: t,
          content: n,
          createdAt: r,
        },
        a,
      );
    }
    async function p(t, n) {
      var a;
      o("WAWebMobilePlatforms").isSMB() || s(0, 79042);
      var i = o("WATimeUtils").unixTime(),
        l = t.id;
      l == null && (l = await o("WAWebNotesIdUtils").generateNoteId(t.chatJid));
      var c = {
          id: l,
          type: t.noteType,
          chatJid: t.chatJid,
          content: t.content,
          createdAt: (a = t.createdAt) != null ? a : i,
          modifiedAt: i,
        },
        d = await r("WAWebNoteSync").getNoteMutation(c);
      o("WALogger").LOG(
        e ||
          (e = babelHelpers.taggedTemplateLiteralLoose([
            "[Notes] addOrEditNoteAction: id ",
            " mutation generated",
          ])),
        l,
      );
      var m = !1;
      await o("WAWebSyncdCoreApi").lockForSync(
        ["note"],
        [d],
        async function () {
          (await o("WAWebDBNoteDatabaseApi").addOrEditNote(c), (m = !0));
        },
        "editNote",
      );
      try {
        m && (n == null || n());
      } catch (e) {
        o("WALogger")
          .WARN(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "Note local-commit observer failed",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("note_local_commit_observer_failed");
      }
      o("WAWebNoteCollection").NoteCollection.add(babelHelpers.extends({}, c), {
        merge: !0,
      });
    }
    async function _(e) {
      var t = e.canonicalChatJid,
        n = e.chatJid,
        a = e.content,
        i = e.type;
      o("WAWebMobilePlatforms").isSMB() || s(0, 79042);
      var l = o("WATimeUtils").unixTime(),
        u = {
          id: await o("WAWebNotesIdUtils").generateNoteId(n),
          type: i,
          chatJid: n,
          content: a,
          createdAt: l,
          modifiedAt: l,
        },
        c = await r("WAWebNoteSync").getNoteMutation(u),
        d = r("err")("Note already exists");
      try {
        await o("WAWebSyncdCoreApi").lockForSync(
          ["note"],
          [c],
          async function () {
            if (
              (await o("WAWebDBNoteDatabaseApi").getNotesByChatJid(n)).length >
                0 ||
              (t != null &&
                t !== n &&
                (await o("WAWebDBNoteDatabaseApi").getNotesByChatJid(t))
                  .length > 0)
            )
              throw d;
            await o("WAWebDBNoteDatabaseApi").addOrEditNote(u);
          },
          "addNoteIfAbsent",
        );
      } catch (e) {
        if (e === d) return !1;
        throw e;
      }
      return (
        o("WAWebNoteCollection").NoteCollection.add(
          babelHelpers.extends({}, u),
          { merge: !0 },
        ),
        !0
      );
    }
    async function f(e, t) {
      var n = await o("WAWebDBNoteDatabaseApi").getNotesByChatJid(t);
      n.length > 0 &&
        (await o("WAWebSchemaNote")
          .getNoteTable()
          .bulkRemove(
            n.map(function (e) {
              return e.id;
            }),
          ),
        o("WAWebNoteCollection").NoteCollection.removeNotesByIds(
          n.map(function (e) {
            return String(e.id);
          }),
        ),
        o("WAWebNoteCollection").NoteCollection.purgeNotesByChatJid(t));
      var r = await o("WAWebDBNoteDatabaseApi").getNotesByChatJid(e);
      if (r.length !== 0) {
        var a = r.map(function (e) {
            return babelHelpers.extends({}, e, { chatJid: t });
          }),
          i = a.map(function (e) {
            return new (o("WAWebNoteModel").Note)(e);
          });
        return (
          o("WAWebNoteCollection").NoteCollection.purgeNotesByChatJid(e),
          o("WAWebNoteCollection").NoteCollection.add(i, { merge: !0 }),
          o("WAWebDBNoteDatabaseApi").bulkUpdateNotes(a)
        );
      }
    }
    ((l.retrieveOnlyNoteForChatJid = c),
      (l.noteAddAction = d),
      (l.noteEditAction = m),
      (l.addOrEditNoteAction = p),
      (l.noteAddIfAbsentAction = _),
      (l.updateNoteJidAction = f));
  },
  98,
);
