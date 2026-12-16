__d(
  "WAWebSetUsernameJob",
  [
    "WAJobOrchestratorTypes",
    "WALogger",
    "WAPromiseQueue",
    "WAWebApiContact",
    "WAWebApiContactUsernameFields",
    "WAWebBackendApi",
    "WAWebMexSetUsernameJob",
    "WAWebOrchestratorNonPersistedJob",
    "WAWebUserPrefsUsername",
    "WAWebUserUtils",
    "WAWebUsernameTypes",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = new (o("WAPromiseQueue").PromiseQueue)();
    function u(e, t) {
      return o("WAWebOrchestratorNonPersistedJob")
        .createNonPersistedJob(
          "setUsernameQueryJob",
          async function () {
            var n = await o("WAWebMexSetUsernameJob").mexSetUsernameQueryJob({
              input: e,
              reserved:
                o("WAWebUserPrefsUsername").getUsernameState() === "RESERVED",
              session_id: t,
              source: "USER_INPUT",
            });
            if (n) {
              var r = o("WAWebUserUtils").getMeUserOrThrow();
              return (
                await m([
                  e != null
                    ? {
                        userId: r,
                        username: o("WAWebUsernameTypes").asUsername(e),
                      }
                    : { userId: r, deleteUsername: !0 },
                ]),
                !0
              );
            }
            return !1;
          },
          { priority: o("WAJobOrchestratorTypes").JobPriority.UI_ACTION },
        )
        .waitUntilCompleted();
    }
    function c(e) {
      var t = e.userId,
        n = e.username,
        r = e.usernameCountryCode;
      return t == null
        ? null
        : n != null && r != null
          ? {
              userId: t,
              username: o("WAWebUsernameTypes").asUsername(n),
              usernameCountryCode: r,
            }
          : n != null
            ? { userId: t, username: o("WAWebUsernameTypes").asUsername(n) }
            : r != null
              ? { userId: t, usernameCountryCode: r }
              : null;
    }
    async function d(t, n) {
      var r = [],
        a = new Map(),
        i = 0,
        l = [];
      for (var s of t) {
        var u = s.userId,
          c = s.username,
          d = s.usernameCountryCode,
          m = n.get(u.toJid()),
          _ = !u.isLid() || o("WAWebApiContact").getPhoneNumber(u) != null,
          f =
            (c != null &&
              ((m == null ? void 0 : m.username) !== c ||
                (m == null ? void 0 : m.usernameSoftDeleted) === !0)) ||
            (s.deleteUsername === !0 &&
              ((_ && (m == null ? void 0 : m.username) != null) ||
                (!_ && (m == null ? void 0 : m.username) !== c))),
          g = d != null && (m == null ? void 0 : m.usernameCountryCode) !== d,
          h = f || g,
          y = !!(_ || (m == null ? void 0 : m.username) != null),
          C = {
            usernameChanged: !!f,
            countryCodeChanged: !!g,
            wasPreviouslyKnown: y,
            isPhoneNumberKnown: !!_,
          };
        if (f) {
          var b;
          C.oldUsername =
            (b = m == null ? void 0 : m.username) != null ? b : void 0;
        }
        if ((a.set(u.toString(), C), !!h)) {
          (i++, l.length < 3 && l.push(u.toLogString()));
          var v = u.toJid(),
            S = { id: v };
          (c != null
            ? (S.username = c)
            : s.deleteUsername === !0 &&
              (_ ? (S.username = void 0) : (S.usernameSoftDeleted = !0),
              s.displayNameLID != null &&
                (S.displayNameLID = s.displayNameLID)),
            d != null && (S.usernameCountryCode = d),
            r.push(S));
        }
      }
      return (
        i > 0 &&
          o("WALogger").LOG(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[username] updated ",
                " usernames in db + collection => ",
                "",
              ])),
            i,
            l,
          ),
        r.length === 0 ||
          (await o("WAWebApiContactUsernameFields").bulkUpdateUsernamesInDb(r),
          await p(r)),
        a
      );
    }
    async function m(e) {
      return s.enqueue(async function () {
        var t = await f(e);
        return d(e, t);
      });
    }
    async function p(e) {
      await o("WAWebBackendApi").frontendSendAndReceive("bulkUpdateUsernames", {
        usernameUpdates: e,
      });
    }
    async function _(e) {
      return m(
        e.map(function (e) {
          var t = e.displayNameLID,
            n = e.userId;
          return { userId: n, displayNameLID: t, deleteUsername: !0 };
        }),
      );
    }
    function f(e) {
      return o("WAWebApiContactUsernameFields").bulkGetContactToUsernameInfoMap(
        e.map(function (e) {
          var t = e.userId;
          return t;
        }),
      );
    }
    ((l.setUsernameQueryJob = u),
      (l.maybeCreateSetUsernameInfoJobArg = c),
      (l.setUsernamesJob = m),
      (l.deleteUsernamesJob = _));
  },
  98,
);
