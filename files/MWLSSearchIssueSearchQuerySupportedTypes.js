__d(
  "MWLSSearchIssueSearchQuerySupportedTypes",
  [
    "CreatorMessagingGating.entrypointutils",
    "LSIntEnum",
    "MWCMOpenChat",
    "gkx",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = [
        (e || (e = o("LSIntEnum"))).ofNumber(1),
        e.ofNumber(3),
        e.ofNumber(4),
        e.ofNumber(2),
        e.ofNumber(6),
        e.ofNumber(7),
        e.ofNumber(8),
        e.ofNumber(9),
        e.ofNumber(13),
        e.ofNumber(16),
      ]
        .concat(
          r("gkx")("24112") ? [(e || (e = o("LSIntEnum"))).ofNumber(14)] : [],
        )
        .concat(
          o("CreatorMessagingGating.entrypointutils").isAPPlusWebInboxEnabled()
            ? [(e || (e = o("LSIntEnum"))).ofNumber(25)]
            : [],
        );
    function u() {
      return o("MWCMOpenChat").isMWCMOpenChatSearchEnabled()
        ? s.concat([(e || (e = o("LSIntEnum"))).ofNumber(28)])
        : s;
    }
    var c = [e.ofNumber(1), e.ofNumber(3), e.ofNumber(4), e.ofNumber(2)],
      d = [
        e.ofNumber(1),
        e.ofNumber(3),
        e.ofNumber(4),
        e.ofNumber(2),
        e.ofNumber(6),
        e.ofNumber(7),
        e.ofNumber(8),
        e.ofNumber(9),
        e.ofNumber(16),
      ],
      m = [e.ofNumber(1)],
      p = [
        e.ofNumber(1),
        e.ofNumber(3),
        e.ofNumber(4),
        e.ofNumber(6),
        e.ofNumber(7),
        e.ofNumber(8),
        e.ofNumber(9),
      ].concat([e.ofNumber(13)]),
      _ = [e.ofNumber(1), e.ofNumber(2)],
      f = [
        e.ofNumber(1),
        e.ofNumber(2),
        e.ofNumber(6),
        e.ofNumber(7),
        e.ofNumber(8),
        e.ofNumber(9),
      ],
      g = [e.ofNumber(1), e.ofNumber(3), e.ofNumber(2)],
      h = [e.ofNumber(1), e.ofNumber(2)];
    ((l.allSupportedTypes = s),
      (l.getUniversalSearchSupportedTypes = u),
      (l.supportedTypesForMSplitUser = c),
      (l.armadilloSupportedTypes = d),
      (l.onlyContacts = m),
      (l.broadcastFlowSupportedTypes = p),
      (l.addParticipantBase = _),
      (l.addParticipantXac = f),
      (l.socialChannelsSupportedTypes = g),
      (l.communityDirectInviteSupportedTypes = h));
  },
  98,
);
