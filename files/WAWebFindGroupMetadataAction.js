__d(
  "WAWebFindGroupMetadataAction",
  [
    "WALogger",
    "WAWebBackendRuntime",
    "WAWebDBParticipantTypes",
    "WAWebGroupDatabaseJob",
    "WAWebGroupMetadataCollection",
    "WAWebGroupQueryBridge",
    "WAWebGroupQueryService",
    "WAWebGroupStoreService",
    "WAWebNoop",
    "WAWebWamNumberToSizeBucket",
  ],
  function (t, n, r, o, a, i, l) {
    var e = ["groupJoinContext", "hasIncompleteParticipantInformation"],
      s,
      u,
      c,
      d,
      m,
      p,
      _ = new WeakSet();
    async function f(e, t) {
      var n = null,
        a = null,
        i = r("WAWebNoop"),
        l = r("WAWebGroupMetadataCollection").get(e);
      if (l) {
        var m = g(l, t);
        if (m != null)
          return (
            o("WALogger").LOG(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "findGroupMetadata: ",
                  " - pending participant query",
                ])),
              e,
            ),
            m.then(function () {
              return { id: e };
            })
          );
        i = h(l, t);
      } else {
        if (((n = await y(e)), !n))
          return (
            o("WALogger").LOG(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "findGroupMetadata: ",
                  " - query missing group participant",
                ])),
              e,
            ),
            b(e, t)
          );
        n.subject != null &&
          o("WAWebGroupQueryBridge").updateSubject(e, n.subject);
      }
      try {
        return (!l || l.stale) && ((a = await C(e)), !a)
          ? (o("WALogger").LOG(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "findGroupMetadata: ",
                  " - query missing group participant",
                ])),
              e,
            ),
            b(e, t))
          : await v(e, n, a, t);
      } catch (t) {
        throw (
          o("WALogger").ERROR(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "findGroupMetadata: ",
                " - query group participant error: ",
                "",
              ])),
            e,
            t,
          ),
          t
        );
      } finally {
        i();
      }
    }
    function g(e, t) {
      var n = e.participantQueryPromise;
      return t == null || (n != null && _.has(n)) ? n : null;
    }
    function h(e, t) {
      if (e.participantQueryPromise != null)
        return (
          o("WALogger").LOG(
            m ||
              (m = babelHelpers.taggedTemplateLiteralLoose([
                "findGroupMetadata: ",
                " - not joining the pending participant query",
              ])),
            e.id,
          ),
          r("WAWebNoop")
        );
      var n = function () {},
        a = new Promise(function (e) {
          n = e;
        });
      return (
        t != null && _.add(a),
        (e.participantQueryPromise = a),
        function () {
          (n(), (e.participantQueryPromise = null));
        }
      );
    }
    function y(e) {
      return (
        o("WAWebBackendRuntime").isWebDiBackendEnabled()
          ? o("WAWebBackendRuntime").runtime(
              o("WAWebGroupStoreService").GroupStoreService,
            ).getGroupMetadataJob
          : o("WAWebGroupDatabaseJob").getGroupMetadataJob
      )(e);
    }
    function C(e) {
      return (
        o("WAWebBackendRuntime").isWebDiBackendEnabled()
          ? o("WAWebBackendRuntime").runtime(
              o("WAWebGroupStoreService").GroupStoreService,
            ).getGroupParticipantJob
          : o("WAWebGroupDatabaseJob").getGroupParticipantJob
      )(e);
    }
    function b(e, t) {
      return (
        o("WAWebBackendRuntime").isWebDiBackendEnabled()
          ? o("WAWebBackendRuntime").runtime(
              o("WAWebGroupQueryService").GroupQueryService,
            ).sendQueryGroup
          : o("WAWebGroupQueryBridge").sendQueryGroup
      )(e, t);
    }
    async function v(t, n, a, i) {
      var l;
      if (n) {
        var s = n.groupJoinContext,
          u = n.hasIncompleteParticipantInformation,
          c = babelHelpers.objectWithoutPropertiesLoose(n, e);
        l = c;
      }
      var d = babelHelpers.extends({ id: t }, l, {
        participants: a == null ? void 0 : a.participants,
        pastParticipants: a == null ? void 0 : a.pastParticipants,
        deviceStale: a
          ? a.staleType === o("WAWebDBParticipantTypes").STALE_TYPES.DEVICE
          : void 0,
        cachedDeviceCount: a == null ? void 0 : a.deviceCount,
        cachedDeviceSizeBucket:
          a != null && a.deviceCount
            ? r("WAWebWamNumberToSizeBucket")(a.deviceCount)
            : null,
      });
      if (
        (a == null ? void 0 : a.staleType) ===
        o("WAWebDBParticipantTypes").STALE_TYPES.PARTICIPANT
      ) {
        o("WALogger").LOG(
          p ||
            (p = babelHelpers.taggedTemplateLiteralLoose([
              "findGroupMetadata: ",
              " - query stale group participant",
            ])),
          t,
        );
        var m = await b(t, i);
        (m == null ? void 0 : m.participants) != null &&
          (d.participants = m.participants);
      }
      return d;
    }
    l.findGroupMetadata = f;
  },
  98,
);
