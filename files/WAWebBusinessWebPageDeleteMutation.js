__d(
  "WAWebBusinessWebPageDeleteMutation",
  [
    "WAWebBusinessWebPageDeleteMutation.graphql",
    "WAWebBusinessWebPageMutationUtils",
    "WAWebRelayClient",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s =
        e !== void 0
          ? e
          : (e = n("WAWebBusinessWebPageDeleteMutation.graphql"));
    async function u(e) {
      try {
        var t,
          n = await o("WAWebRelayClient").commitMutation(
            s,
            { input: { custom_urls: [{ path: e }], delete_all: !1 } },
            {
              accessToken: await o(
                "WAWebBusinessWebPageMutationUtils",
              ).getBusinessWebPageAccessToken(),
              environmentType: "facebook",
            },
          ),
          r = n == null ? void 0 : n.xwa_custom_url_delete,
          a = r == null || (t = r.custom_urls[0]) == null ? void 0 : t.status;
        return (
          (r == null ? void 0 : r.success) === !0 &&
          a != null &&
          a === "STATUS_DELETED"
        );
      } catch (e) {
        return (
          o(
            "WAWebBusinessWebPageMutationUtils",
          ).logBusinessWebPageMutationError(
            e,
            "business-web-page-delete-failed",
          ),
          !1
        );
      }
    }
    l.deleteBusinessWebPage = u;
  },
  98,
);
