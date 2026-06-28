// Test Clock V2
// 'Had to move here it was causing too much errors on pages that did not have a test clock' - old jmb
// well no shit it's a clock - new jmb
setInterval(function() {
    let tht_text = document.getElementById("time-text").innerHTML;
    var date = new Date();
    var time = date.toLocaleTimeString();
   document.getElementById("time-actual-text").firstChild.nodeValue = time;
  }, 1000);