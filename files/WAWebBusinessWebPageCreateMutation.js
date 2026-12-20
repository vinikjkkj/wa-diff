__d(
  "WAWebBusinessWebPageCreateMutation",
  [
    "WAWebBusinessWebPageCreateMutation.graphql",
    "WAWebBusinessWebPageMutationUtils",
    "WAWebRelayClient",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s =
        e !== void 0
          ? e
          : (e = n("WAWebBusinessWebPageCreateMutation.graphql"));
    async function u(e) {
      try {
        var t = await o("WAWebRelayClient").commitMutation(
            s,
            { input: { custom_urls: [{ path: e }] } },
            {
              accessToken: await o(
                "WAWebBusinessWebPageMutationUtils",
              ).getBusinessWebPageAccessToken(),
              environmentType: "facebook",
            },
          ),
          n = t == null ? void 0 : t.xwa_custom_url_create,
          r = n == null ? void 0 : n.custom_urls[0],
          a = (r == null ? void 0 : r.status) == null ? null : r.status;
        return (
          (n == null ? void 0 : n.success) === !0 && a === "STATUS_CREATED"
        );
      } catch (e) {
        return (
          o(
            "WAWebBusinessWebPageMutationUtils",
          ).logBusinessWebPageMutationError(
            e,
            "business-web-page-publish-failed",
          ),
          !1
        );
      }
    }
    l.publishBusinessWebPage = u;
  },
  98,
);
