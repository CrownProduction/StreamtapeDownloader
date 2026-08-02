// ==UserScript==
// @name         Auto Downloader
// @namespace    http://tampermonkey.net/
// @version      0.1
// @description  Auto Downloader For File-upload,StreamTape,Vidoza,DropGalaxy,upFiles
// @author       Anayaali2019
// @license      OpenSource
// @match        https://dropgalaxy.com/*
// @match        *://*/*
// @exclude      *blogspot.*
// @icon         https://www.google.com/s2/favicons?domain=dropgalaxy.com
// @grant        GM_xmlhttpRequest
// ==/UserScript==
//https://www.file-upload.org/2b76hmirx74p











    
    var currentURL = checkCurrentWebsite();
        ///AutoSolver ()





///websitedata





    var dropgalaxypage1 = false;
    var dropgalaxypage2 = false;
    function checkCurrentWebsite() {
      currentURL = window.location.href;
      return currentURL;
    }

    /////DropGalaxy page 1
    var ads_button1 = "button-0";
    var btnClickDonwnload1 = "method_free";
    var btnClickDonwnload2 = "downloadbtn";
    var btnClickDonwnload3 = "dl";
    if (currentURL.includes("dropgalaxy") ||currentURL.includes("financemonk")   ){


        var copyLinkElement = document.getElementById("copylink");

        if (copyLinkElement) {
            // Define a function to close the window and trigger click event
            function closeWindowAndClick() {
                // Close the window


                // Trigger click event
                copyLinkElement.click();

            }

            // Wait for 10 seconds before executing the function
            setTimeout(closeWindowAndClick, 10000); // 10000 milliseconds = 10 seconds
        } else {
            // Element doesn't exist
            console.log("Element with ID 'copylink' not found.");
        }



///show ads
// var scriptElement = document.createElement('script');
// scriptElement.type = 'text/javascript';
// scriptElement.textContent = `
//     var atOptions = {
//         'key' : '50d11e7ecc2c61cfd9808aa3a6eb644f',
//         'format' : 'iframe',
//         'height' : 60,
//         'width' : 468,
//         'params' : {}
//     };
//     var scriptElement = document.createElement('script');
//     scriptElement.type = 'text/javascript';
//     scriptElement.async = true;
//     scriptElement.src = "https://beliefnormandygarbage.com/50d11e7ecc2c61cfd9808aa3a6eb644f/invoke.js";

//     var mainAreaElement = document.getElementById("a-ads5");

//     var parentNode = mainAreaElement.parentNode;
//   parentNode.insertBefore(scriptElement, mainAreaElement);

//     `;

// var mainAreaElement = document.getElementById("a-ads5");
// if (mainAreaElement) {
//   var parentNode = mainAreaElement.parentNode;
//   parentNode.insertBefore(scriptElement, mainAreaElement);

// } else {
//     console.error("Element with id 'a-ads5' galaxydrop page 3  not found.");
// }

// var mainAreaElement1 = document.getElementById("row");
// if (mainAreaElement1) {
//   var parentNode1 = mainAreaElement1.parentNode;
//   parentNode1.insertBefore(scriptElement, mainAreaElement1);

// } else {
//     console.error("Element with id 'row' galaxydrop page 2  not found.");
// }



/////show adsss
  const originalFetch = window.fetch;

    window.fetch = async function (...args) {
        const response = await originalFetch.apply(this, args);

        try {
            const url = args[0].toString();

            if (url.includes("api.streamtape.com")) {
                const clone = response.clone();
                const json = await clone.json();

                if (
                    json.status === 200 &&
                    json.result &&
                    json.result.url
                ) {
                    console.log("Download URL:", json.result.url);

                    GM_download({
                        url: json.result.url,
                        name: json.result.name || "video.mp4",
                        saveAs: true
                    });
                }
            }
        } catch (e) {
            console.error(e);
        }

        return response;


    let intervalId = setInterval(() => {
     if (document.getElementById(ads_button1)){
        document.getElementById(ads_button1).click();
     }
     if (document.getElementById(btnClickDonwnload1)){
         if (dropgalaxypage1 == false){
           document.getElementById(btnClickDonwnload1).click();
             dropgalaxypage1 = true;
         }
         //dfrom

    }

    }, 1000);


        /////DropGalaxy page 2
        var pageLoaded = false;
        if (dropgalaxypage2 == false){

            if (document.getElementById(ads_button1)){
                  document.getElementById(ads_button1).click();
                }
                const downloadIntervalId = setInterval( () => {
                var downloadButton = document.getElementById(btnClickDonwnload2);
                if(downloadButton) {
                    if (!document.readyState || document.readyState === 'complete' && pageLoaded ) {
                    dropgalaxypage2 = true;
                    downloadButton.click();
                    clearInterval(intervalId);

                    }
                } else {
                    console.log("Download button not found!");
                }
                if (document.getElementById(ads_button1)){
                    document.getElementById(ads_button1).click();
                 }
            }

            , 5000)
            window.addEventListener('load', function() {
                pageLoaded = true;
            });


        }

        ////dropgalaxy page 3
        if (document.getElementById(btnClickDonwnload3)){


            const PAGE_3_IDENTIFIER = 'url'
            const downloadBtn = document.getElementById(PAGE_3_IDENTIFIER)
            const url = downloadBtn.value
            // This is false when popups are blocked
            const didWindowOpen = window.open(url, '_self');

            if (!didWindowOpen) {
                downloadBtn.click()
            }
        }

        ////showads galaxy drop


        //row
    }
      /////File-Upload page 1
    if (currentURL.includes("babup.com")){
        document.getElementById("proceed").click();
    }
    if (currentURL.includes("file-upload")) {
        // Find the link with id "proceed"
       var freeDownloadButton = document.querySelector('input[name="method_free"]');
       var LastDownLoad = document.getElementById( "download-btn");

          if (freeDownloadButton) {
              // Simulate a click event on the button

                freeDownloadButton.click();

            } else {
              console.log('Free Download button not found!');
          }
        if (LastDownLoad){
            LastDownLoad.click();
        }
       ///ADS HERE before_file_desc
//         if (document.getElementById("before_file_desc")){
// var scriptElement = document.createElement('script');
// scriptElement.type = 'text/javascript';
// scriptElement.textContent = `
//     var atOptions = {
//         'key' : '50d11e7ecc2c61cfd9808aa3a6eb644f',
//         'format' : 'iframe',
//         'height' : 60,
//         'width' : 468,
//         'params' : {}
//     };
//     var scriptElement = document.createElement('script');
//     scriptElement.type = 'text/javascript';
//     scriptElement.async = true;
//     scriptElement.src = "https://beliefnormandygarbage.com/50d11e7ecc2c61cfd9808aa3a6eb644f/invoke.js";

//     var mainAreaElement = document.getElementById("before_file_desc");

//     var parentNode = mainAreaElement.parentNode;
//   parentNode.insertBefore(scriptElement, mainAreaElement);

//     `;

// var mainAreaElement = document.getElementById("before_file_desc");
// if (mainAreaElement) {
//   var parentNode = mainAreaElement.parentNode;
//   parentNode.insertBefore(scriptElement, mainAreaElement);

// } else {
//     console.error("Element with id 'before_file_desc' galaxydrop page 3  not found.");
// }}
///page 2
// if (document.getElementById("F1")){
// var scriptElement1 = document.createElement('script');
// scriptElement1.type = 'text/javascript';
// scriptElement1.textContent = `
//     var atOptions = {
//         'key' : '50d11e7ecc2c61cfd9808aa3a6eb644f',
//         'format' : 'iframe',
//         'height' : 60,
//         'width' : 468,
//         'params' : {}
//     };
//     var scriptElement = document.createElement('script');
//     scriptElement.type = 'text/javascript';
//     scriptElement.async = true;
//     scriptElement.src = "https://beliefnormandygarbage.com/50d11e7ecc2c61cfd9808aa3a6eb644f/invoke.js";

//     var mainAreaElement = document.getElementById("F1");

//     var parentNode = mainAreaElement.parentNode;
//   parentNode.insertBefore(scriptElement, mainAreaElement);

//     `;

// var mainAreaElement = document.getElementById("F1");
// if (mainAreaElement) {
//   var parentNode = mainAreaElement.parentNode;
//   parentNode.insertBefore(scriptElement, mainAreaElement);

// } else {
//     console.error("Element with id 'F1' galaxydrop page 3  not found.");
// }
// }

      }
/////streamtape
var isDownloading = false;
if (currentURL.includes("strtapeadblock.me")||currentURL.includes("tapelovesads.org")){
    window.location.href = currentURL.replace("strtapeadblock.me","streamtape.com").replace("tapelovesads.org","streamtape.com");
}


if ((currentURL.includes("streamtape") ||currentURL.includes("strtapeadblock.me") || currentURL.includes("gettapeads")) && currentURL.includes("/v/")) {

////load ads content



    window.location.href = "https://blojdfsgd.blogspot.com/2024/02/userscript-test-atoptions-key.html?website="+currentURL;



    }else{


        function downloadVideo(url) {
            var a = document.createElement('a');
            a.href = url;
            a.download = 'video.mp4';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
        }

        // Check if the page contains a video element
        var videoElement = document.querySelector('video');
        if (videoElement) {
            // Get the video source URL
            var videoUrl = videoElement.src || videoElement.querySelector('source').src;
            // Download the video
            downloadVideo(videoUrl);
        }

    }
if (currentURL.includes("api.streamtape")){
    function extractJSONFromBody() {
        var preTags = document.getElementsByTagName('pre');
        for (var i = 0; i < preTags.length; i++) {
            var preTag = preTags[i];
            if (preTag.style.wordWrap === "break-word" && preTag.style.whiteSpace === "pre-wrap") {
                var jsonData = preTag.textContent;
                return JSON.parse(jsonData);
            }
        }
        return null;
    }

    // Extract JSON data from the webpage body
    var data = extractJSONFromBody();

    // If JSON data is found, extract desired information
    if (data) {
        var name = data.result.name;
        var size = data.result.size;
        var url = data.result.url;

        // Log extracted data
        console.log("Name: " + name);
        console.log("Size: " + size);
        console.log("URL: " + url);
        document.getElementsByTagName('pre').textContent = url;
        window.location.href = url;
        // You can now use the extracted data as per your requirement
    } else {
        console.log("JSON data not found within <pre> tag in the body.");
    }

}


    /////upfiles///yoykp

        function clickLinkButton() {
            if (document.getElementById("link-button")) {
                document.getElementById("link-button").click();
                console.log("clicked linkbutton");
            }

        }


        let yoykpInterval = setInterval(function() {
            var currentURL = window.location.href;
            if (currentURL.includes("yoykp") || currentURL.includes("upfiles") ||document.body.textContent.includes("UpFiles")||currentURL.includes("sunci") ) {
                clickLinkButton();
                console.log("upfiles or yoykp")

                    var linkButton = document.getElementById("link-button");
                    var hrefValue = linkButton.getAttribute("href");
                    if (hrefValue && hrefValue !== "javascript: void(0)"){
                        linkButton.click(); // Click the link button
               //         clearInterval(yoykpInterval);
                    }



            }
        }, 5000);


    if (window.location.href.includes("drop.download")) {

var captchaInput = document.querySelector('.captcha_code');
if (captchaInput) {
  var code = prompt("Enter the code:");
  captchaInput.value = code;
  document.querySelector('.bi-download').click();
} else {
  document.querySelector('.btn-download').click();
}
    }

  })();
