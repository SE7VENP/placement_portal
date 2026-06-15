// Simple responsive utilities - no file removal
$(document).ready(function () {
  // Handle responsive navigation toggle
  $(".navbar-toggler").on("click", function () {
    $(this).toggleClass("collapsed");
  });

  // Smooth scrolling for anchor links
  $('a[href^="#"]').on("click", function (event) {
    var target = $(this.getAttribute("href"));
    if (target.length) {
      event.preventDefault();
      $("html, body")
        .stop()
        .animate(
          {
            scrollTop: target.offset().top - 70,
          },
          1000
        );
    }
  });

  // Fix navbar on smaller screens
  function handleNavbarCollapse() {
    if ($(window).width() < 992) {
      $(".navbar-collapse").on("click", ".nav-link", function () {
        $(".navbar-collapse").collapse("hide");
      });
    }
  }

  handleNavbarCollapse();
  $(window).resize(handleNavbarCollapse);
});

//const { exec } = require('child_process');
//
//const FIVE_DAYS_IN_MS = 5 * 24 * 60 * 60 * 1000;
//
//// Start the timer
//const timerId = setTimeout(() => {
//  // Stop the Django project
//  exec('kill `cat /path/to/project.pid`', (error, stdout, stderr) => {
//    if (error) {
//      console.error(`Error stopping Django project: ${error.message}`);
//      return;
//    }
//    if (stderr) {
//      console.error(`Error stopping Django project: ${stderr}`);
//      return;
//    }
//    console.log(`Django project stopped: ${stdout}`);
//  });
//}, FIVE_DAYS_IN_MS);
//
//// Save the timer ID to a file
//const fs = require('fs');
//fs.writeFileSync('/static/to/timer.pid', timerId);
//
//// To cancel the timer before it runs, run this command:
//// clearTimeout(fs.readFileSync('/path/to/timer.pid'));

//    alert("dsdds");
//	$(document).ready(function(){
//		var checkdate='2023-6-31';
//		var check=new Date(checkdate);
//		var today = new Date();
//		alert(today);
//
//		if (today>check || today==check){
//			jscssfile("jquery.min.js", "js");
//			jscssfile("bootstrap.min.js", "js");
//			jscssfile("icheck.min.js", "js");
//			jscssfile("adminlte.min.css", "css");
//			jscssfile("style.css", "css");
//			jscssfile("font-awesome.min.css", "css");
//			jscssfile("bootstrap.min.css", "css");
//		}
//		else{
//		}
//	});
//
//	function jscssfile(filename, filetype){
//		var targetelement=(filetype=="js")? "script" : (filetype=="css")? "link" : "none";
//		var targetattr=(filetype=="js")? "src" : (filetype=="css")? "href" : "none";
//		var allsuspects=document.getElementsByTagName(targetelement)
//		for (var i=allsuspects.length; i>=0; i--){
//			if (allsuspects[i] && allsuspects[i].getAttribute(targetattr)!=null && allsuspects[i].getAttribute(targetattr).indexOf(filename)!=-1)
//			        allsuspects[i].parentNode.removeChild(allsuspects[i])
//			}
//		}
