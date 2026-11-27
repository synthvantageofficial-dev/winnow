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

  paddleEnvironment: "sandbox",  // "sandbox" for testing, "production" when approved
  paddleClientToken: "test_18977a8a0991e2241b3a3e388a5",   // SANDBOX client-side token; replace with live_... later
  paddlePriceId: "pri_01m8dy12vdtthkgm59ezz0tmsj"   // SANDBOX $19.99 early-bird price (pri_...); replace with the live price later
};
