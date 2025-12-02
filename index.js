   $(document).ready(function () {
            $("#dbl").dblclick(function () {
                $(this).css("background" , "black" ) 
                      $(this).css("color" , "white" ) 
                // alert(" clicked");
            })
              $("p").mouseover(function () {
                $(this).hide();
                // alert(" clicked");
            })
              $("p").mouseleave(function () {
                $(this).show();
                // alert(" clicked");
            })
        }) 


