__d(
  "WAWebGroupMembershipFormPlainAnswersEncoder",
  ["WAWebGroupMembershipFormProto"],
  function (t, n, r, o, a, i, l) {
    var e = 3,
      s = 16,
      u = {
        encode: async function (n) {
          return {
            encryptedPayload: o(
              "WAWebGroupMembershipFormProto",
            ).encodeGroupMembershipFormSubmission(n),
            reportingToken: {
              token: self.crypto.getRandomValues(new Uint8Array(s)),
              version: e,
            },
          };
        },
      };
    l.plainGroupMembershipFormAnswersEncoder = u;
  },
  98,
);
