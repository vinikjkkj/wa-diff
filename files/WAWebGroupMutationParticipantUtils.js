__d(
  "WAWebGroupMutationParticipantUtils",
  [
    "WALogger",
    "WAWebABProps",
    "WAWebApiContact",
    "WAWebMiscErrors",
    "WAWebResolvePersonToContact",
    "WAWebUsernameTypes",
    "WAWebWidFactory",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u;
    function c(e, t, n) {
      return g(d(e, t), n);
    }
    function d(e, t) {
      var n = o("WAWebWidFactory").asUserWidOrThrow(e.id),
        r = m(n, e),
        a = r.phoneNumber,
        i = r.username;
      return f(
        n,
        a,
        i == null ? null : o("WAWebUsernameTypes").serializeUsername(i),
        t,
      );
    }
    function m(e, t) {
      var n,
        r = { phoneNumber: t.phoneNumber, username: t.username };
      return r.phoneNumber != null || r.username != null
        ? r
        : (n = o("WAWebResolvePersonToContact").getKnownOrgMemberIdentifiers(
              e,
            )) != null
          ? n
          : r;
    }
    function p(e, t, n) {
      var r = o("WAWebWidFactory").asUserWidOrThrow(e.id);
      return r.isFbidBot() ? { phoneNumber: r } : c(e, t, n);
    }
    function _(e, t, n, r, o) {
      return g(f(e, t, n, r), o);
    }
    function f(e, t, n, r) {
      var a = e.isLid() ? t : e;
      if (
        o("WAWebABProps").getABPropConfigValue(
          "username_group_mutation_enabled",
        ) &&
        r
      ) {
        var i = e.isLid() ? e : o("WAWebApiContact").getCurrentLid(e);
        return i == null
          ? { type: "missing", identifier: "lid" }
          : n != null
            ? { type: "found", participant: { lid: i, username: n } }
            : a != null
              ? {
                  type: "found",
                  participant: {
                    lid: i,
                    phoneNumber: o("WAWebWidFactory").asUserWidOrThrow(a),
                  },
                }
              : { type: "missing", identifier: "username-and-pn" };
      }
      return a == null
        ? { type: "missing", identifier: "pn" }
        : {
            type: "found",
            participant: {
              phoneNumber: o("WAWebWidFactory").asUserWidOrThrow(a),
            },
          };
    }
    function g(t, n) {
      e: {
        var r = t;
        if (
          ((typeof r == "object" && r !== null) || typeof r == "function") &&
          r.type === "found" &&
          "participant" in r
        ) {
          var a = r.participant;
          return a;
        }
        if (
          ((typeof r == "object" && r !== null) || typeof r == "function") &&
          r.type === "missing" &&
          r.identifier === "lid"
        ) {
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "getGroupMutationParticipant: ",
                  ": no lid",
                ])),
              n,
            )
            .sendLogs("getGroupMutationParticipant-" + n + "-missing-lid");
          break e;
        }
        if (
          ((typeof r == "object" && r !== null) || typeof r == "function") &&
          r.type === "missing" &&
          r.identifier === "username-and-pn"
        ) {
          o("WALogger")
            .ERROR(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "getGroupMutationParticipant: ",
                  ": username and pn is null",
                ])),
              n,
            )
            .sendLogs(
              "getGroupMutationParticipant-" + n + "-missing-username-and-pn",
            );
          break e;
        }
        if (
          ((typeof r == "object" && r !== null) || typeof r == "function") &&
          r.type === "missing" &&
          r.identifier === "pn"
        ) {
          o("WALogger")
            .ERROR(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "getGroupMutationParticipant: ",
                  ": no pn",
                ])),
              n,
            )
            .sendLogs("getGroupMutationParticipant-" + n + "-missing-pn");
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            r,
        );
      }
      throw new (o("WAWebMiscErrors").ActionError)();
    }
    ((l.getGroupMutationParticipant = c),
      (l.lookUpGroupMutationParticipant = d),
      (l.getGroupAddParticipant = p),
      (l.getGroupMutationParticipantFromIdentity = _));
  },
  98,
);
