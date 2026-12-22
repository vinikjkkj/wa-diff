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
          m = n.get(u.toJid());
        if (!p(s, m == null ? void 0 : m.username)) {
          var f = !u.isLid() || o("WAWebApiContact").getPhoneNumber(u) != null,
            g =
              (c != null &&
                ((m == null ? void 0 : m.username) !== c ||
                  (m == null ? void 0 : m.usernameSoftDeleted) === !0)) ||
              (s.deleteUsername === !0 &&
                ((f && (m == null ? void 0 : m.username) != null) ||
                  (!f && (m == null ? void 0 : m.username) !== c))),
            h = d != null && (m == null ? void 0 : m.usernameCountryCode) !== d,
            y = g || h,
            C = !!(f || (m == null ? void 0 : m.username) != null),
            b = {
              usernameChanged: !!g,
              countryCodeChanged: !!h,
              wasPreviouslyKnown: C,
              isPhoneNumberKnown: !!f,
            };
          if (g) {
            var v;
            b.oldUsername =
              (v = m == null ? void 0 : m.username) != null ? v : void 0;
          }
          if ((a.set(u.toString(), b), !!y)) {
            (i++, l.length < 3 && l.push(u.toLogString()));
            var S = u.toJid(),
              R = { id: S };
            (c != null
              ? (R.username = c)
              : s.deleteUsername === !0 &&
                (f ? (R.username = void 0) : (R.usernameSoftDeleted = !0),
                s.displayNameLID != null &&
                  (R.displayNameLID = s.displayNameLID)),
              d != null && (R.usernameCountryCode = d),
              r.push(R));
          }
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
          await _(r)),
        a
      );
    }
    async function m(e) {
      return s.enqueue(async function () {
        var t = await g(e);
        return d(e, t);
      });
    }
    function p(e, t) {
      if (e.learnOnlyIfUnidentified !== !0) return !1;
      var n = e.phoneNumberFromMsg,
        r = e.userId;
      if (t != null || !r.isLid()) return !0;
      var a = o("WAWebApiContact").getPhoneNumber(r);
      return a != null && !a.equals(n);
    }
    async function _(e) {
      await o("WAWebBackendApi").frontendSendAndReceive("bulkUpdateUsernames", {
        usernameUpdates: e,
      });
    }
    async function f(e) {
      return m(
        e.map(function (e) {
          var t = e.displayNameLID,
            n = e.userId;
          return { userId: n, displayNameLID: t, deleteUsername: !0 };
        }),
      );
    }
    function g(e) {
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
      (l.deleteUsernamesJob = f));
  },
  98,
);
