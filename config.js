// Everything you may need to change lives here.
// Empty Supabase or Paddle values = PREVIEW mode (nothing is saved or charged).
window.WINNOW = {
  name: "Winnow",            // codename — final name is chosen when the domain is bought
  priceRegular: "$24.99",
  priceEarly: "$19.99",
  earlyLimit: 5000,
  contactEmail: "synthvantage.official@gmail.com",   // shown on the page and legal pages
  legalName: "ANKIT YADAV",                          // as registered with Paddle

  supabaseUrl: "https://gqeodlaqfmowtxxviidt.supabase.co",            // project "winnow-landing"
  supabaseAnonKey: "sb_publishable_0EtiQ8daw5Oj7dNIzy5TiQ_vIeTFrpH",   // public publishable key (safe in a web page)

  // LIVE (real money). Sandbox values for testing: token test_18977a8a0991e2241b3a3e388a5, price pri_01m8dy12vdtthkgm59ezz0tmsj
  paddleEnvironment: "production",
  paddleClientToken: "live_0129bbb84ab3d06c938c93c969e",   // public client-side token (safe in a web page)
  paddlePriceId: "pri_01m8e4c3v6fbkc4jyaw8pasns2"          // $19.99 one-time early-bird price
};
