$(document).ready(function () {

    // check to see if the blog list has been turned on
    if ($("div").hasClass("hub_toc-wrapper")) {
        var header = '';
        $(".hub_article-body h2").each(function () {
            // get each h2 text
            var t = $(this).html();
            // remove special characters from h2 text
            var cleanText = formatText(t);

            // create div above h2 and assign id
            $(this).before('<div id="' + cleanText + '" class="hub_scroll-margin-top-large"></div>');

            // create the <li> list
            header = header + '<li class="hub_toc-li"><a href="#' + cleanText + '">' + t + '</a></li>';

            $(".hub_toc").html(header);

        });
    }


    function formatText(t) {

        t = t.replace(/[^a-z0-9\s]/gi, '');
        t = t.replace(/[$@%]/g, '');
        t = t.replace(/\s+/g, '-');
        t = t.replace(/ *\([^)]*\) */g, "");
        t = t.replace(/ *\([^)]*\) */g, "").toLowerCase();

        //console.log(t);
        return t;

    }

});