__d(
  "WAWebMexFetchMembershipFormKeyJob",
  [
    "WAWebMexClient",
    "WAWebMexFetchMembershipFormKeyJobQuery.graphql",
    "WAWebParseMexGroupEncryptionKey",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s =
        e !== void 0
          ? e
          : (e = n("WAWebMexFetchMembershipFormKeyJobQuery.graphql"));
    async function u(e) {
      var t,
        n,
        a = await o("WAWebMexClient").fetchQuery(s, { id: e.toString() }),
        i = a.xwa2_group_query_by_id;
      if (i == null)
        throw r("err")("[group-root-key] the form key response has no group");
      var l = i.membership_form_key;
      if (i.group_encryption_key === void 0 || l === void 0)
        throw r("err")(
          "[group-root-key] the form key response leaves out a key field",
        );
      var u = o(
        "WAWebParseMexGroupEncryptionKey",
      ).parseMexGroupEncryptionKeyData(l);
      if (l != null && u == null)
        throw r("err")("[group-root-key] the published form key is unreadable");
      return {
        groupKeyId:
          (t = (n = i.group_encryption_key) == null ? void 0 : n.key_id) != null
            ? t
            : null,
        formKey: u,
      };
    }
    l.mexFetchMembershipFormKey = u;
  },
  98,
);
