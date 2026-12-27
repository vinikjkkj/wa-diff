__d(
  "XBusinessClaimInstagramAccountWithOAuthController",
  ["XController"],
  function (t, n, r, o, a, i) {
    a.exports = n("XController").create("/business/instagram/claim/oauth/", {
      business_id: { type: "FBID" },
      code: { type: "String" },
      state: { type: "String" },
    });
  },
  null,
);
