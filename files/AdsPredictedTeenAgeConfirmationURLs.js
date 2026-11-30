__d(
  "AdsPredictedTeenAgeConfirmationURLs",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e =
        "https://accountscenter.facebook.com/youraccount/birthday/?entrypoint=profile_page&is_from_dialog=true",
      l =
        "https://accountscenter.instagram.com/youraccount/birthday/?entrypoint=profile_page&is_from_dialog=true";
    function s(t) {
      return t ? l : e;
    }
    ((i.FACEBOOK_ACCOUNTS_CENTER_BIRTHDAY_URL = e),
      (i.INSTAGRAM_ACCOUNTS_CENTER_BIRTHDAY_URL = l),
      (i.getAccountsCenterBirthdayURL = s));
  },
  66,
);
