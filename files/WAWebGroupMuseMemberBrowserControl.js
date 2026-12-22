__d(
  "WAWebGroupMuseMemberBrowserControl",
  [
    "WALogger",
    "WATimeUtils",
    "WAWebGroupMuseMemberSessions",
    "WAWebHatchBrowserControl",
    "WAWebHatchBrowserControlReleases",
    "WAWebHatchBrowserControlSession",
    "WAWebHatchGroupMemberBrowserTaskClient",
    "WAWebNoop",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = 6e5,
      u = "browser-task:";
    function c(t, n) {
      var a = t.groupWid,
        i = t.taskID,
        l = o("WAWebGroupMuseMemberSessions").acquireGroupMuseMemberSession(a);
      if (l.kind !== "session") return null;
      var u = l.hold,
        c = u.remainingSessionMs();
      c != null &&
        c < s &&
        (o("WALogger").LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "hatch-group-member-takeover/replacing-late-session",
            ])),
        ),
        u.invalidate());
      var p = new (r("WAWebHatchGroupMemberBrowserTaskClient"))(u, n),
        _ = r("WAWebHatchBrowserControlReleases").forKey(
          a.toString() + " " + d(i),
        ),
        f = new (r("WAWebHatchBrowserControlSession"))(
          {
            heartbeat: function (t) {
              return p.heartbeat(t);
            },
            isGrantSessionGone: function () {
              return p.isGrantSessionGone();
            },
            release: function (t) {
              return p.release(t);
            },
            takeover: function (t) {
              return p.takeover(t, m());
            },
          },
          o("WATimeUtils").unixTimeMs,
          r("WAWebNoop"),
          _,
        );
      return (
        f.subscribe(function (e) {
          e.kind !== "requesting" &&
            !o("WAWebHatchBrowserControl").isDriving(e) &&
            _.whenSettled(function () {
              return u.release();
            });
        }),
        {
          control: {
            grantConnectionID: function () {
              return p.getGrantConnectionID();
            },
            isGrantSessionGone: function () {
              return p.isGrantSessionGone();
            },
            session: f,
          },
          hold: u,
        }
      );
    }
    function d(e) {
      return e.startsWith(u) ? e.slice(u.length) : e;
    }
    function m() {
      var e = window.devicePixelRatio,
        t = Math.round(window.innerWidth * e),
        n = Math.round(window.innerHeight * e);
      return t > 0 && n > 0 && Number.isFinite(t + n)
        ? { devicePixelRatio: e, height: n, width: t }
        : null;
    }
    l.createGroupMuseMemberBrowserControl = c;
  },
  98,
);
