// Fonction pour gérer le clic sur l'icône de like
function toggleLike(element) {
    element.classList.toggle('liked');
}

// Alternative avec addEventListener 
document.addEventListener('DOMContentLoaded', function () {
    // Récupère tous les conteneurs de like
    const likeContainers = document.querySelectorAll('.like-container');

    // Ajoute un écouteur d'événement à chaque conteneur
    likeContainers.forEach(function (container) {
        container.addEventListener('click', function () {
            console.log('Like toggled!');
        });
    });
});
