 var direita = 0;
  var esquerda = 0;
  var distancia = 300;

$(function() {


	function sumirSetas() {
		$('.div-galeria .seta.direita').hide();
		$('.div-galeria .seta.esquerda').hide();
	}

	function mostrarSetas(esquerda, direita) {
    	 $('.div-galeria .seta.esquerda').css('left', esquerda +'px');
    	 $('.div-galeria .seta.esquerda').show();

    	 $('.div-galeria .seta.direita').css('right', direita +'px');
    	 $('.div-galeria .seta.direita').show(); 
	}

  $('.div-galeria .seta.esquerda').click(function(event) {
	if (esquerda > 0) {
	    event.preventDefault();
	    sumirSetas();

		esquerda = esquerda - distancia;
		direita = direita + distancia;  

	    $('.div-galeria').animate({
		     scrollLeft: "-="+distancia+"px"
	    }, "slow", function(){
			mostrarSetas(esquerda, direita);
	    });
	}
  });


   $('.div-galeria .seta.direita').click(function(event) {
   	if (direita <= 0) {
	    event.preventDefault();
		sumirSetas();

		esquerda += distancia;
		direita -= distancia;

	    $('.div-galeria').animate({
		     scrollLeft: "+="+distancia+"px"
	    }, "slow", function(){
			mostrarSetas(esquerda, direita);
	    });
	}
  });

   $('.div-galeria').bind('scroll',function () {
       var distanciaMovida = parseInt($('.div-galeria').scrollLeft()); 
       sumirSetas();
       esquerda = 0 + distanciaMovida;
       direita = 0 - distanciaMovida;
		mostrarSetas(esquerda, direita);
	});

});