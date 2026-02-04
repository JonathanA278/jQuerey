 $(function() {
            var $info = $('.info');
            var $secret = $('.secret');

            $('#hideBtn').on('click', function() {
                $secret.hide();
                $info.show();
             
            });

            $('#showBtn').on('click', function() {
                $secret.show();
                $info.hide();
               
            });
        });