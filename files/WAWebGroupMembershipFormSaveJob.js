__d(
  "WAWebGroupMembershipFormSaveJob",
  [
    "WALogger",
    "WAWebBackendErrors",
    "WAWebDBGroupsGroupMetadata",
    "WAWebGroupMembershipFormGating",
    "WAWebGroupMembershipFormProto",
    "WAWebGroupMembershipFormStoreJob",
    "WAWebGroupMembershipFormTypes",
    "WAWebGroupRootKeyGatingUtils",
    "WAWebGroupRootKeyStore",
    "WAWebMembershipFormCrypto",
    "WAWebMembershipFormKeyPublication",
    "WAWebMexFetchGroupInfoJob",
    "WAWebMexFetchMembershipFormKeyJob",
    "WAWebMexUpdateGroupPropertyJob",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = 409,
      d = 413;
    async function m(t, n) {
      try {
        if (n == null)
          return (
            await o("WAWebMexUpdateGroupPropertyJob").mexUpdateGroupPropertyJob(
              t.toString(),
              { membership_form: { questions: null } },
            ),
            await p(t, null),
            { type: "success" }
          );
        var a =
            o("WAWebGroupRootKeyGatingUtils").isGroupRootKeyEnabled() &&
            o(
              "WAWebGroupMembershipFormGating",
            ).isGroupMembershipFormGemEnabled(),
          i = a ? await _(t) : await g(t);
        if (i == null)
          return {
            type: "error",
            code: a
              ? o("WAWebGroupMembershipFormTypes")
                  .GroupMembershipFormSaveErrorCode.FAILED
              : o("WAWebGroupMembershipFormTypes")
                  .GroupMembershipFormSaveErrorCode.NOT_AVAILABLE,
          };
        var l = o("WAWebGroupMembershipFormProto").encodeGroupMembershipForm(n);
        return (
          await o("WAWebMexUpdateGroupPropertyJob").mexUpdateGroupPropertyJob(
            t.toString(),
            {
              membership_form: {
                questions: o("WAWebGroupMembershipFormProto").bytesToXWA2Binary(
                  l,
                ),
              },
            },
          ),
          await p(t, l.slice().buffer, i),
          { type: "success" }
        );
      } catch (t) {
        var s = y(t);
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[gmf] membership form ",
                  " failed: ",
                  "",
                ])),
              n == null ? "delete" : "save",
              s,
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("gmf-membership-form-save-failed"),
          { type: "error", code: s }
        );
      }
    }
    async function p(e, t, n) {
      try {
        await o("WAWebGroupMembershipFormStoreJob").storeGroupMembershipForm(
          e,
          t,
          n,
        );
      } catch (e) {
        o("WALogger")
          .WARN(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[gmf] membership form local store failed",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("gmf-membership-form-local-store-failed");
      }
    }
    async function _(e) {
      var t = await o(
        "WAWebMembershipFormKeyPublication",
      ).ensureMembershipFormKey(e);
      return (function (t) {
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.type === "ready" &&
          "keyId" in t
        ) {
          var n = t.keyId;
          return n;
        }
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          (t.type === "keyUnavailable" || t.type === "notOnThisDevice")
        )
          return f(e);
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          (t.type === "rateLimited" || t.type === "failed")
        )
          return null;
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            t,
        );
      })(t);
    }
    async function f(e) {
      var t = await o(
          "WAWebMexFetchMembershipFormKeyJob",
        ).mexFetchMembershipFormKey(e),
        n = t.formKey,
        r = t.groupKeyId;
      if (n == null || n.keyId !== r) return null;
      var a = await o("WAWebGroupRootKeyStore").getCurrentGroupRootKey(e);
      return a == null ||
        a.keyId !== n.keyId ||
        (await o("WAWebMembershipFormCrypto").matchesMembershipFormPublicKeys(
          a.rootKey,
          n.publicKeyPayload,
        ))
        ? n.keyId
        : (o("WALogger")
            .ERROR(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[GMF] the server's form key doesn't derive from this device's root key",
                ])),
            )
            .sendLogs("gmf-form-key-public-key-mismatch", { sampling: 0.01 }),
          null);
    }
    async function g(e) {
      var t,
        n =
          (t = await o("WAWebDBGroupsGroupMetadata").getGroupMetadata(e)) ==
          null
            ? void 0
            : t.membershipFormKeyId;
      return n != null ? n : h(e);
    }
    async function h(e) {
      var t = await o(
        "WAWebMexFetchGroupInfoJob",
      ).mexFetchGroupMembershipFormFromGroupInfo(e);
      return t == null
        ? null
        : (await p(e, t.membershipForm, t.membershipFormKeyId),
          t.membershipFormKeyId);
    }
    function y(e) {
      return e instanceof o("WAWebBackendErrors").ServerStatusCodeError
        ? e.status === c
          ? o("WAWebGroupMembershipFormTypes").GroupMembershipFormSaveErrorCode
              .NOT_AVAILABLE
          : e.status === d
            ? o("WAWebGroupMembershipFormTypes")
                .GroupMembershipFormSaveErrorCode.TOO_LARGE
            : o("WAWebGroupMembershipFormTypes")
                .GroupMembershipFormSaveErrorCode.FAILED
        : o("WAWebGroupMembershipFormTypes").GroupMembershipFormSaveErrorCode
            .FAILED;
    }
    l.saveGroupMembershipFormJob = m;
  },
  98,
);
