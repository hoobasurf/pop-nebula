
(function(){function T(t){var r=[].slice.call(document.querySelectorAll(".hub .tile,.hub button,.hub [data-t]")).find(function(e){return e.textContent.toUpperCase().indexOf(t)>=0});if(r)r.click()}
var s=document.getElementById("hrSt"),a=document.getElementById("hrAm");
if(s)s.onclick=function(){window.go&&go("boxes")};
if(a)a.onclick=function(){window.go&&go("profile");setTimeout(function(){T("AMBASSADEUR")},350)};
})();
