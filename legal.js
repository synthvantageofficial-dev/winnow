// Fills names and contact details on the legal pages from config.js.
(function(){
  var C = window.WINNOW || {};
  function set(sel, val){ document.querySelectorAll(sel).forEach(function(e){ e.textContent = val; }); }
  set("[data-name]", C.name || "Winnow");
  set("[data-early]", C.priceEarly || "$19.99");
  set("[data-legal]", C.legalName || "[your legal name]");
  document.querySelectorAll("[data-contact]").forEach(function(e){
    if(C.contactEmail){ e.textContent = C.contactEmail; e.href = "mailto:" + C.contactEmail; }
    else { e.textContent = "[contact email]"; e.removeAttribute("href"); }
  });
  var d = document.querySelector(".draft");
  if(d && C.legalName && C.contactEmail) d.hidden = true;
})();
