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
      m;
    async function p(e) {
      var t = null,
        n = null,
        a = r("WAWebNoop"),
        i = r("WAWebGroupMetadataCollection").get(e);
      if (i) {
        if (i.participantQueryPromise)
          return (
            o("WALogger").LOG(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "findGroupMetadata: ",
                  " - pending participant query",
                ])),
              e,
            ),
            i.participantQueryPromise.then(function () {
              return { id: e };
            })
          );
        a = _(i);
      } else {
        if (((t = await f(e)), !t))
          return (
            o("WALogger").LOG(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "findGroupMetadata: ",
                  " - query missing group participant",
                ])),
              e,
            ),
            h(e)
          );
        t.subject != null &&
          o("WAWebGroupQueryBridge").updateSubject(e, t.subject);
      }
      try {
        return (!i || i.stale) && ((n = await g(e)), !n)
          ? (o("WALogger").LOG(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "findGroupMetadata: ",
                  " - query missing group participant",
                ])),
              e,
            ),
            h(e))
          : await y(e, t, n);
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
        a();
      }
    }
    function _(e) {
      var t = function () {};
      return (
        (e.participantQueryPromise = new Promise(function (e) {
          t = e;
        })),
        function () {
          (t(), (e.participantQueryPromise = null));
        }
      );
    }
    function f(e) {
      return (
        o("WAWebBackendRuntime").isWebDiBackendEnabled()
          ? o("WAWebBackendRuntime").runtime(
              o("WAWebGroupStoreService").GroupStoreService,
            ).getGroupMetadataJob
          : o("WAWebGroupDatabaseJob").getGroupMetadataJob
      )(e);
    }
    function g(e) {
      return (
        o("WAWebBackendRuntime").isWebDiBackendEnabled()
          ? o("WAWebBackendRuntime").runtime(
              o("WAWebGroupStoreService").GroupStoreService,
            ).getGroupParticipantJob
          : o("WAWebGroupDatabaseJob").getGroupParticipantJob
      )(e);
    }
    function h(e) {
      return (
        o("WAWebBackendRuntime").isWebDiBackendEnabled()
          ? o("WAWebBackendRuntime").runtime(
              o("WAWebGroupQueryService").GroupQueryService,
            ).sendQueryGroup
          : o("WAWebGroupQueryBridge").sendQueryGroup
      )(e);
    }
    async function y(t, n, a) {
      var i;
      if (n) {
        var l = n.groupJoinContext,
          s = n.hasIncompleteParticipantInformation,
          u = babelHelpers.objectWithoutPropertiesLoose(n, e);
        i = u;
      }
      var c = babelHelpers.extends({ id: t }, i, {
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
          m ||
            (m = babelHelpers.taggedTemplateLiteralLoose([
              "findGroupMetadata: ",
              " - query stale group participant",
            ])),
          t,
        );
        var d = await h(t);
        (d == null ? void 0 : d.participants) != null &&
          (c.participants = d.participants);
      }
      return c;
    }
    l.findGroupMetadata = p;
  },
  98,
);
